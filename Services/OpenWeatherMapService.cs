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
            return GetDemoOrMissingKeyResult(cacheKey, normalizedCity, options);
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
            return GetDemoOrMissingKeyResult(cacheKey, "Your Location", options, latitude, longitude);
        }

        var query = $"lat={latitude.ToString(CultureInfo.InvariantCulture)}&lon={longitude.ToString(CultureInfo.InvariantCulture)}";
        var location = await GetReverseGeocodeAsync(latitude, longitude, options.ApiKey, cancellationToken);
        return await GetWeatherCoreAsync(cacheKey, query, "your location", options, cancellationToken, latitude, longitude, location);
    }

    private WeatherResult GetDemoOrMissingKeyResult(string cacheKey, string place, WeatherOptions options, double? latitude = null, double? longitude = null)
    {
        if (!options.EnableDemoDataWhenApiKeyMissing)
        {
            return WeatherResult.Failure("The OpenWeatherMap API key is not configured yet. Add it to appsettings.json and try again.");
        }

        var demoBundle = CreateDemoBundle(place, latitude, longitude);
        _cache.Set(cacheKey, demoBundle, TimeSpan.FromMinutes(Math.Max(1, options.CacheExpiryMinutes)));
        return WeatherResult.Success(demoBundle);
    }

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
            return ApiResult<T>.Failure("OpenWeatherMap rejected the API key. Paste a real key from your OpenWeatherMap account into appsettings.json.");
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

    private static WeatherBundle CreateDemoBundle(string requestedCity, double? requestedLatitude, double? requestedLongitude)
    {
        var location = ResolveDemoLocation(requestedCity, requestedLatitude, requestedLongitude);
        var city = location.Name;
        var now = DateTimeOffset.Now;
        var condition = GetDemoCondition(city);
        var hash = GetDemoSeed(city);
        var baseTemperature = 18 + hash % 10;
        var isWetCondition = condition.Id is >= 200 and < 600;
        var sunrise = new DateTimeOffset(now.Year, now.Month, now.Day, 6, 10, 0, now.Offset).ToUnixTimeSeconds();
        var sunset = new DateTimeOffset(now.Year, now.Month, now.Day, 17, 35, 0, now.Offset).ToUnixTimeSeconds();

        var current = new CurrentWeatherApiResponse
        {
            CityName = city,
            Sys = new SystemInfo { Country = "Demo", Sunrise = sunrise, Sunset = sunset },
            Main = new MainWeatherInfo
            {
                Temperature = baseTemperature,
                FeelsLike = baseTemperature + 1,
                Humidity = 52 + hash % 30,
                Pressure = 1012 + hash % 16
            },
            Wind = new WindInfo { Speed = 2.4 + hash % 30 / 10.0 },
            Coord = new CoordinateInfo { Latitude = location.Latitude, Longitude = location.Longitude },
            Clouds = new CloudInfo { All = condition.Id > 800 ? 72 : 18 },
            Visibility = 10000,
            Weather =
            [
                new WeatherConditionInfo
                {
                    Id = condition.Id,
                    Main = condition.Main,
                    Description = condition.Description,
                    Icon = condition.Icon
                }
            ]
        };

        var forecast = new ForecastApiResponse();
        for (var day = 0; day < 5; day++)
        {
            for (var hour = 0; hour < 24; hour += 3)
            {
                var forecastTime = now.Date.AddDays(day).AddHours(hour);
                var temp = baseTemperature + day - 1 + (hour is >= 12 and <= 15 ? 4 : 0);
                var wetterHour = isWetCondition && hour is >= 9 and <= 18;
                var precipitationChance = wetterHour ? Math.Clamp(0.45 + (hash % 25 / 100.0) - (day * 0.04), 0.15, 0.85) : 0.05;
                var rainAmount = wetterHour ? Math.Round(0.3 + (hash % 12 / 10.0), 1) : 0;
                forecast.List.Add(new ForecastItemInfo
                {
                    UnixTime = new DateTimeOffset(forecastTime).ToUnixTimeSeconds(),
                    Main = new MainWeatherInfo
                    {
                        Temperature = temp,
                        FeelsLike = temp,
                        TempMin = temp - 2,
                        TempMax = temp + 2,
                        Humidity = Math.Clamp(current.Main.Humidity - day * 2 + hour / 3, 35, 96),
                        Pressure = current.Main.Pressure
                    },
                    Weather =
                    [
                        new WeatherConditionInfo
                        {
                            Id = condition.Id,
                            Main = condition.Main,
                            Description = condition.Description,
                            Icon = condition.Icon
                        }
                    ],
                    Wind = new WindInfo { Speed = Math.Round(current.Wind.Speed + ((hour / 3) % 3) * 0.35, 1) },
                    Clouds = new CloudInfo { All = isWetCondition ? 72 + (hour % 4) * 4 : current.Clouds.All },
                    Visibility = isWetCondition ? 8000 : 10000,
                    ProbabilityOfPrecipitation = precipitationChance,
                    Rain = new RainInfo { ThreeHours = rainAmount }
                });
            }
        }

        return new WeatherBundle
        {
            Current = current,
            Forecast = forecast,
            Location = location,
            AirQuality = new AirQualityApiResponse
            {
                List = [new AirQualityItemInfo { Main = new AirQualityMainInfo { Aqi = 2 } }]
            },
            RetrievedAt = DateTimeOffset.UtcNow,
            IsDemoData = true
        };
    }

    private static WeatherConditionInfo GetDemoCondition(string city)
    {
        return (GetDemoSeed(city) % 4) switch
        {
            0 => new WeatherConditionInfo { Id = 800, Main = "Clear", Description = "clear sky", Icon = "01d" },
            1 => new WeatherConditionInfo { Id = 500, Main = "Rain", Description = "light rain", Icon = "10d" },
            2 => new WeatherConditionInfo { Id = 802, Main = "Clouds", Description = "scattered clouds", Icon = "03d" },
            _ => new WeatherConditionInfo { Id = 701, Main = "Mist", Description = "mist", Icon = "50d" }
        };
    }

    private static GeoLocationInfo ResolveDemoLocation(string requestedCity, double? latitude, double? longitude)
    {
        if (latitude.HasValue && longitude.HasValue)
        {
            return new GeoLocationInfo
            {
                Name = string.IsNullOrWhiteSpace(requestedCity) ? "Your Current Location" : requestedCity,
                Country = "Demo",
                Latitude = latitude.Value,
                Longitude = longitude.Value
            };
        }

        var normalized = string.Join(' ', requestedCity.Trim().ToLowerInvariant().Split(' ', StringSplitOptions.RemoveEmptyEntries));
        return normalized switch
        {
            "cape town" or "capetown" => DemoLocation("Cape Town", "Western Cape", -33.9249, 18.4241),
            "durban" => DemoLocation("Durban", "KwaZulu-Natal", -29.8587, 31.0218),
            "johannesburg" or "joburg" or "jozi" => DemoLocation("Johannesburg", "Gauteng", -26.2041, 28.0473),
            "pretoria" or "tshwane" => DemoLocation("Pretoria", "Gauteng", -25.7479, 28.2293),
            "gqeberha" or "port elizabeth" => DemoLocation("Gqeberha", "Eastern Cape", -33.9608, 25.6022),
            "bloemfontein" => DemoLocation("Bloemfontein", "Free State", -29.0852, 26.1596),
            "mbombela" or "nelspruit" => DemoLocation("Mbombela", "Mpumalanga", -25.4658, 30.9853),
            "polokwane" => DemoLocation("Polokwane", "Limpopo", -23.9045, 29.4689),
            "kimberley" => DemoLocation("Kimberley", "Northern Cape", -28.7282, 24.7499),
            "mahikeng" or "mafikeng" => DemoLocation("Mahikeng", "North West", -25.8652, 25.6442),
            _ => new GeoLocationInfo { Name = requestedCity.Trim(), Country = "Demo" }
        };
    }

    private static GeoLocationInfo DemoLocation(string name, string state, double latitude, double longitude) => new()
    {
        Name = name,
        State = state,
        Country = "ZA",
        Latitude = latitude,
        Longitude = longitude
    };

    private static int GetDemoSeed(string value)
    {
        unchecked
        {
            var hash = 17;
            foreach (var character in value.Trim().ToUpperInvariant())
            {
                hash = (hash * 31) + character;
            }

            return hash == int.MinValue ? int.MaxValue : Math.Abs(hash);
        }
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
