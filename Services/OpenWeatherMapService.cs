using System.Globalization;
using System.Net;
using System.Text.Json;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Options;
using SmartWeatherSystem.Models.Weather;

namespace SmartWeatherSystem.Services;

public sealed class OpenWeatherMapService : IWeatherService
{
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web);
    private readonly HttpClient _httpClient;
    private readonly IMemoryCache _cache;
    private readonly IOptionsMonitor<WeatherOptions> _options;

    public OpenWeatherMapService(HttpClient httpClient, IMemoryCache cache, IOptionsMonitor<WeatherOptions> options)
    {
        _httpClient = httpClient;
        _cache = cache;
        _options = options;
    }

    public async Task<WeatherResult> GetWeatherAsync(string city, CancellationToken cancellationToken)
    {
        var normalizedCity = city.Trim();
        if (string.IsNullOrWhiteSpace(normalizedCity))
        {
            return WeatherResult.Failure("Enter a city name to check the weather.");
        }

        var options = _options.CurrentValue;
        var cacheKey = $"weather:city:{normalizedCity.ToLowerInvariant()}";

        if (IsMissingOrExampleKey(options.ApiKey))
        {
            return MissingApiKeyResult();
        }

        var location = await GetDirectGeocodeAsync(normalizedCity, options.ApiKey, cancellationToken);
        return await GetWeatherCoreAsync(
            cacheKey,
            $"q={Uri.EscapeDataString(normalizedCity)}",
            normalizedCity,
            options,
            cancellationToken,
            location: location);
    }

    public async Task<WeatherResult> GetWeatherByCoordinatesAsync(double latitude, double longitude, double? accuracyMeters, CancellationToken cancellationToken)
    {
        if (latitude is < -90 or > 90 || longitude is < -180 or > 180)
        {
            return WeatherResult.Failure("The location coordinates were invalid. Please try the location button again.");
        }

        var options = _options.CurrentValue;
        var cacheKey = $"weather:coords:{Math.Round(latitude, 3)}:{Math.Round(longitude, 3)}";

        if (IsMissingOrExampleKey(options.ApiKey))
        {
            return MissingApiKeyResult();
        }

        var query = $"lat={latitude.ToString(CultureInfo.InvariantCulture)}&lon={longitude.ToString(CultureInfo.InvariantCulture)}";
        var location = await GetReverseGeocodeAsync(latitude, longitude, options.ApiKey, cancellationToken);
        return await GetWeatherCoreAsync(cacheKey, query, "your location", options, cancellationToken, latitude, longitude, location);
    }

    private static WeatherResult MissingApiKeyResult() => WeatherResult.Failure(
        "The OpenWeatherMap API key is not configured. Add OpenWeatherMap:ApiKey with .NET User Secrets or an environment variable, then try again.");

    private async Task<WeatherResult> GetWeatherCoreAsync(
        string cacheKey,
        string query,
        string requestedPlace,
        WeatherOptions options,
        CancellationToken cancellationToken,
        double? requestedLatitude = null,
        double? requestedLongitude = null,
        GeoLocationInfo? location = null)
    {
        if (_cache.TryGetValue<WeatherBundle>(cacheKey, out var cached) && cached is not null)
        {
            cached.FromCache = true;
            return WeatherResult.Success(cached);
        }

        using var timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeoutCts.CancelAfter(TimeSpan.FromSeconds(Math.Max(1, options.TimeoutSeconds)));

        try
        {
            var current = await GetFromApiAsync<CurrentWeatherApiResponse>("weather", query, requestedPlace, options.ApiKey, timeoutCts.Token);
            if (!current.IsSuccess)
            {
                return WeatherResult.Failure(current.ErrorMessage);
            }

            if (requestedLatitude.HasValue && requestedLongitude.HasValue)
            {
                current.Value!.Coord.Latitude = requestedLatitude.Value;
                current.Value.Coord.Longitude = requestedLongitude.Value;
            }

            var forecast = await GetFromApiAsync<ForecastApiResponse>("forecast", query, requestedPlace, options.ApiKey, timeoutCts.Token);
            if (!forecast.IsSuccess)
            {
                return WeatherResult.Failure(forecast.ErrorMessage);
            }

            var bundle = new WeatherBundle
            {
                Current = current.Value!,
                Forecast = forecast.Value!,
                AirQuality = await GetAirQualityAsync(current.Value!.Coord, options.ApiKey, timeoutCts.Token),
                Location = location,
                RetrievedAt = DateTimeOffset.UtcNow,
                FromCache = false
            };

            _cache.Set(cacheKey, bundle, TimeSpan.FromMinutes(Math.Max(1, options.CacheExpiryMinutes)));
            return WeatherResult.Success(bundle);
        }
        catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
        {
            return WeatherResult.Failure("The weather service took too long to respond. Please try again in a moment.");
        }
        catch (HttpRequestException)
        {
            return WeatherResult.Failure("The weather service cannot be reached right now. Please check your connection and try again.");
        }
        catch (JsonException)
        {
            return WeatherResult.Failure("The weather service returned an unexpected response. Please try again later.");
        }
    }

    private async Task<ApiResult<T>> GetFromApiAsync<T>(string endpoint, string query, string requestedPlace, string apiKey, CancellationToken cancellationToken)
    {
        var url = $"https://api.openweathermap.org/data/2.5/{endpoint}?{query}&units=metric&appid={Uri.EscapeDataString(apiKey)}";
        using var response = await _httpClient.GetAsync(url, cancellationToken);

        if (response.StatusCode == HttpStatusCode.NotFound)
        {
            return ApiResult<T>.Failure($"No weather data was found for \"{requestedPlace}\". Check the spelling and try again.");
        }

        if (response.StatusCode == HttpStatusCode.Unauthorized)
        {
            return ApiResult<T>.Failure("OpenWeatherMap rejected the API key. Update your .NET User Secret or OpenWeatherMap__ApiKey environment variable and try again.");
        }

        if ((int)response.StatusCode == 429)
        {
            return ApiResult<T>.Failure("The OpenWeatherMap API quota has been reached. Please try again later.");
        }

        if (!response.IsSuccessStatusCode)
        {
            return ApiResult<T>.Failure("OpenWeatherMap could not complete the request. Please try again shortly.");
        }

        await using var stream = await response.Content.ReadAsStreamAsync(cancellationToken);
        var value = await JsonSerializer.DeserializeAsync<T>(stream, JsonOptions, cancellationToken);

        return value is null
            ? ApiResult<T>.Failure("No weather data was returned. Please try another city.")
            : ApiResult<T>.Success(value);
    }

    private async Task<AirQualityApiResponse?> GetAirQualityAsync(CoordinateInfo coordinates, string apiKey, CancellationToken cancellationToken)
    {
        if (coordinates.Latitude == 0 && coordinates.Longitude == 0)
        {
            return null;
        }

        var query = $"lat={coordinates.Latitude.ToString(CultureInfo.InvariantCulture)}&lon={coordinates.Longitude.ToString(CultureInfo.InvariantCulture)}";
        var result = await GetFromApiAsync<AirQualityApiResponse>("air_pollution", query, "air quality", apiKey, cancellationToken);
        return result.IsSuccess ? result.Value : null;
    }

    private async Task<GeoLocationInfo?> GetDirectGeocodeAsync(string city, string apiKey, CancellationToken cancellationToken)
    {
        var url = $"https://api.openweathermap.org/geo/1.0/direct?q={Uri.EscapeDataString(city)}&limit=1&appid={Uri.EscapeDataString(apiKey)}";
        return (await GetGeoAsync(url, cancellationToken)).FirstOrDefault();
    }

    private async Task<GeoLocationInfo?> GetReverseGeocodeAsync(double latitude, double longitude, string apiKey, CancellationToken cancellationToken)
    {
        var url = $"https://api.openweathermap.org/geo/1.0/reverse?lat={latitude.ToString(CultureInfo.InvariantCulture)}&lon={longitude.ToString(CultureInfo.InvariantCulture)}&limit=1&appid={Uri.EscapeDataString(apiKey)}";
        var location = (await GetGeoAsync(url, cancellationToken)).FirstOrDefault() ?? new GeoLocationInfo
        {
            Name = "Your Current Location",
            Latitude = latitude,
            Longitude = longitude
        };

        var preciseLocation = await GetPreciseReverseLocationAsync(latitude, longitude, cancellationToken);
        if (preciseLocation is not null)
        {
            location.DisplayName = preciseLocation.DisplayName;
            location.Road = preciseLocation.Address.Road;
            location.Suburb = FirstNonEmpty(preciseLocation.Address.Suburb, preciseLocation.Address.Neighbourhood);
            location.CityDistrict = preciseLocation.Address.CityDistrict;
            location.Name = FirstNonEmpty(
                preciseLocation.Address.City,
                preciseLocation.Address.Town,
                preciseLocation.Address.Village,
                location.Name,
                "Your Current Location");
            location.State = FirstNonEmpty(preciseLocation.Address.State, location.State);
            location.Country = FirstNonEmpty(preciseLocation.Address.Country, location.Country);
        }

        return location;
    }

    private async Task<NominatimReverseResponse?> GetPreciseReverseLocationAsync(double latitude, double longitude, CancellationToken cancellationToken)
    {
        try
        {
            var url = $"https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat={latitude.ToString(CultureInfo.InvariantCulture)}&lon={longitude.ToString(CultureInfo.InvariantCulture)}&zoom=18&addressdetails=1";
            using var request = new HttpRequestMessage(HttpMethod.Get, url);
            request.Headers.UserAgent.ParseAdd("SmartWeatherSystem/1.0");

            using var response = await _httpClient.SendAsync(request, cancellationToken);
            if (!response.IsSuccessStatusCode)
            {
                return null;
            }

            await using var stream = await response.Content.ReadAsStreamAsync(cancellationToken);
            return await JsonSerializer.DeserializeAsync<NominatimReverseResponse>(stream, JsonOptions, cancellationToken);
        }
        catch
        {
            return null;
        }
    }

    private async Task<List<GeoLocationInfo>> GetGeoAsync(string url, CancellationToken cancellationToken)
    {
        try
        {
            using var response = await _httpClient.GetAsync(url, cancellationToken);
            if (!response.IsSuccessStatusCode)
            {
                return [];
            }

            await using var stream = await response.Content.ReadAsStreamAsync(cancellationToken);
            return await JsonSerializer.DeserializeAsync<List<GeoLocationInfo>>(stream, JsonOptions, cancellationToken) ?? [];
        }
        catch
        {
            return [];
        }
    }

    private static bool IsMissingOrExampleKey(string apiKey)
    {
        if (string.IsNullOrWhiteSpace(apiKey))
        {
            return true;
        }

        var trimmedKey = apiKey.Trim();
        return trimmedKey.Contains("YOUR_OPENWEATHERMAP_API_KEY", StringComparison.OrdinalIgnoreCase)
            || trimmedKey.Equals("abc123yourkeyhere", StringComparison.OrdinalIgnoreCase)
            || trimmedKey.Equals("your-api-key", StringComparison.OrdinalIgnoreCase)
            || trimmedKey.Equals("your_api_key", StringComparison.OrdinalIgnoreCase);
    }

    private static string FirstNonEmpty(params string?[] values)
    {
        return values.FirstOrDefault(value => !string.IsNullOrWhiteSpace(value)) ?? string.Empty;
    }

    private sealed class ApiResult<T>
    {
        private ApiResult()
        {
        }

        public T? Value { get; private init; }
        public string ErrorMessage { get; private init; } = string.Empty;
        public bool IsSuccess => Value is not null;

        public static ApiResult<T> Success(T value) => new() { Value = value };
        public static ApiResult<T> Failure(string message) => new() { ErrorMessage = message };
    }
}
