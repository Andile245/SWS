using System.Globalization;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Mvc;
using SmartWeatherSystem.Models.Weather;
using SmartWeatherSystem.Services;

namespace SmartWeatherSystem.Controllers;

public sealed class WeatherController : Controller
{
    private const string UnitSessionKey = "weather-unit";
    private const string HistorySessionKey = "weather-history";
    private readonly IWeatherService _weatherService;
    private readonly IHttpClientFactory _httpClientFactory;

    public WeatherController(IWeatherService weatherService, IHttpClientFactory httpClientFactory)
    {
        _weatherService = weatherService;
        _httpClientFactory = httpClientFactory;
    }

    [HttpGet]
    public async Task<IActionResult> Search(string? city, CancellationToken cancellationToken)
    {
        var model = CreateBaseModel(city);

        if (string.IsNullOrWhiteSpace(city))
        {
            model.Message = "Enter a city name to check the current conditions and forecast.";
            return View("Results", model);
        }

        var result = await _weatherService.GetWeatherAsync(city, cancellationToken);
        if (!result.IsSuccess || result.Data is null)
        {
            model.Message = result.ErrorMessage ?? "Weather data could not be loaded. Please try again.";
            return View("Results", model);
        }

        AddToHistory(result.Data.Current.CityName);
        model = CreateBaseModel(result.Data.Current.CityName);
        ApplyWeatherData(model, result.Data);

        return View("Results", model);
    }

    [HttpGet]
    public async Task<IActionResult> Location(double lat, double lon, double? accuracy, CancellationToken cancellationToken)
    {
        var model = CreateBaseModel("Your Location");
        var result = await _weatherService.GetWeatherByCoordinatesAsync(lat, lon, accuracy, cancellationToken);

        if (!result.IsSuccess || result.Data is null)
        {
            model.Message = result.ErrorMessage ?? "Weather data could not be loaded for your location. Please try again.";
            return View("Results", model);
        }

        model = CreateBaseModel("Your Current Location");
        ApplyWeatherData(model, result.Data);
        if (model.Current is not null)
        {
            model.Current.Latitude = lat;
            model.Current.Longitude = lon;
            model.Current.IsBrowserLocation = true;
            model.Current.LocationAccuracyMeters = accuracy;
            if (string.IsNullOrWhiteSpace(model.Current.CityName) || model.Current.CityName.Equals("Your Location", StringComparison.OrdinalIgnoreCase))
            {
                model.Current.CityName = "Your Current Location";
            }
        }

        return View("Results", model);
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult ToggleUnit(string unit, string? city)
    {
        var nextUnit = unit is WeatherUnits.Fahrenheit or WeatherUnits.Kelvin
            ? unit
            : WeatherUnits.Celsius;
        HttpContext.Session.SetString(UnitSessionKey, nextUnit);

        if (string.IsNullOrWhiteSpace(city))
        {
            return RedirectToAction("Index", "Home");
        }

        return RedirectToAction(nameof(Search), new { city });
    }

    [HttpGet]
    public async Task<IActionResult> Compare(string? firstCity, string? secondCity, CancellationToken cancellationToken)
    {
        var model = new WeatherCompareViewModel
        {
            FirstCityQuery = firstCity,
            SecondCityQuery = secondCity
        };

        if (string.IsNullOrWhiteSpace(firstCity) || string.IsNullOrWhiteSpace(secondCity))
        {
            model.Message = "Enter two cities to compare their weather side by side.";
            return View(model);
        }

        var firstResultTask = _weatherService.GetWeatherAsync(firstCity, cancellationToken);
        var secondResultTask = _weatherService.GetWeatherAsync(secondCity, cancellationToken);
        await Task.WhenAll(firstResultTask, secondResultTask);

        var firstResult = await firstResultTask;
        var secondResult = await secondResultTask;

        if (!firstResult.IsSuccess || firstResult.Data is null || !secondResult.IsSuccess || secondResult.Data is null)
        {
            model.Message = firstResult.ErrorMessage ?? secondResult.ErrorMessage ?? "One of the cities could not be loaded.";
            return View(model);
        }

        model.FirstCity = CreateBaseModel(firstResult.Data.Current.CityName);
        ApplyWeatherData(model.FirstCity, firstResult.Data);
        model.SecondCity = CreateBaseModel(secondResult.Data.Current.CityName);
        ApplyWeatherData(model.SecondCity, secondResult.Data);

        return View(model);
    }

    [HttpGet]
    public async Task<IActionResult> Assistant(string? question, string? currentCity, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(question))
        {
            return Json(new { answer = "Ask me about a city, travel date, rain, wind, clothing, or the best day to go out." });
        }

        var request = ParseAssistantQuestion(question, currentCity);
        if (string.IsNullOrWhiteSpace(request.City))
        {
            return Json(new { answer = BuildGeneralWeatherAnswer(question) });
        }

        var result = await _weatherService.GetWeatherAsync(request.City, cancellationToken);
        if (!result.IsSuccess || result.Data is null)
        {
            return Json(new { answer = result.ErrorMessage ?? "I could not load that city right now. Please check the city name and try again." });
        }

        var model = CreateBaseModel(result.Data.Current.CityName);
        ApplyWeatherData(model, result.Data);

        return Json(new { answer = BuildAssistantAnswer(question, request, model) });
    }

    [HttpGet]
    public async Task<IActionResult> Translate(string? text, string? language, CancellationToken cancellationToken)
    {
        var supportedLanguages = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
        {
            "af", "zu", "xh", "nso", "tn", "st", "ts", "ss", "ve", "nr"
        };
        var source = text?.Trim();
        if (string.IsNullOrWhiteSpace(source) || source.Length > 500 || string.IsNullOrWhiteSpace(language) || !supportedLanguages.Contains(language))
        {
            return BadRequest();
        }

        var client = _httpClientFactory.CreateClient();
        var requestUrl = $"https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl={Uri.EscapeDataString(language)}&dt=t&q={Uri.EscapeDataString(source)}";
        using var response = await client.GetAsync(requestUrl, cancellationToken);
        if (!response.IsSuccessStatusCode)
        {
            return StatusCode((int)response.StatusCode);
        }

        await using var stream = await response.Content.ReadAsStreamAsync(cancellationToken);
        using var document = await JsonDocument.ParseAsync(stream, cancellationToken: cancellationToken);
        var translated = new StringBuilder();
        foreach (var segment in document.RootElement[0].EnumerateArray())
        {
            if (segment.GetArrayLength() > 0 && segment[0].ValueKind == JsonValueKind.String)
            {
                translated.Append(segment[0].GetString());
            }
        }

        return Json(new { translation = translated.ToString() });
    }

    [HttpGet]
    public IActionResult Maps() => View();

    [HttpGet]
    public IActionResult Statistics() => View();

    [HttpGet]
    public IActionResult Alerts() => View();

    [HttpGet]
    public IActionResult AirQuality() => View();

    [HttpGet]
    public IActionResult Settings() => View();

    [HttpGet]
    public IActionResult About() => View();

    private WeatherDisplayViewModel CreateBaseModel(string? city)
    {
        return new WeatherDisplayViewModel
        {
            CityQuery = city,
            Unit = GetSelectedUnit(),
            SearchHistory = GetHistory()
        };
    }

    private static AssistantRequest ParseAssistantQuestion(string question, string? currentCity)
    {
        var normalized = Regex.Replace(question.Trim(), @"\s+", " ");
        var requestedDays = TryReadInt(normalized, @"next(?:\s+coming)?\s+(\d+)\s+days")
            ?? TryReadInt(normalized, @"coming\s+(\d+)\s+days")
            ?? TryReadInt(normalized, @"in\s+(\d+)\s+days")
            ?? (normalized.Contains("tomorrow", StringComparison.OrdinalIgnoreCase) ? 2 : null);

        var city = TryReadCity(normalized) ?? currentCity;
        return new AssistantRequest(city?.Trim(), requestedDays);
    }

    private static bool IsWeatherRelatedQuestion(string question)
    {
        var value = question.ToLowerInvariant();
        var weatherTerms = new[]
        {
            "weather", "forecast", "climate", "rain", "raining", "storm", "thunder", "lightning",
            "wind", "windy", "cloud", "cloudy", "sun", "sunny", "hot", "heat", "cold", "temperature",
            "humid", "humidity", "pressure", "visibility", "snow", "fog", "mist", "hail", "uv",
            "umbrella", "jacket", "coat", "sunscreen", "beach", "hike", "hiking", "picnic",
            "run", "jog", "jogging", "cycle", "cycling", "drive", "driving", "travel", "trip",
            "outside", "outdoor", "today", "tomorrow", "weekend", "days", "morning", "afternoon",
            "evening", "safe to", "good day", "what should i wear", "what should i expect"
        };

        return weatherTerms.Any(value.Contains);
    }

    private static string BuildGeneralWeatherAnswer(string question)
    {
        var value = question.ToLowerInvariant();

        if (value.Contains("climate"))
        {
            return "Climate describes long-term weather patterns for a place, while weather describes short-term conditions like today’s rain, wind, heat, or clouds. If you give me a city, I can help with the current forecast too.";
        }

        if (value.Contains("umbrella") || value.Contains("rain"))
        {
            return "I can help you decide about an umbrella, but I need a city or your current location. Try: \"Will I need an umbrella in Durban today?\"";
        }

        if (value.Contains("wear") || value.Contains("jacket") || value.Contains("coat"))
        {
            return "Clothing depends on temperature, wind, and rain. Tell me the city, for example: \"What should I wear in Cape Town tomorrow?\"";
        }

        if (value.Contains("trip") || value.Contains("travel") || value.Contains("drive") || value.Contains("beach") || value.Contains("hike") || value.Contains("picnic"))
        {
            return "I can help plan weather-related activities. Tell me the destination and date range, for example: \"I am going to Cape Town in 10 days. What should I expect?\"";
        }

        return "I can answer weather, climate, forecast, travel, clothing, and outdoor-activity questions. Please include a city or use your current location so I can give more specific advice.";
    }

    private static int? TryReadInt(string value, string pattern)
    {
        var match = Regex.Match(value, pattern, RegexOptions.IgnoreCase);
        return match.Success && int.TryParse(match.Groups[1].Value, out var number) ? number : null;
    }

    private static string? TryReadCity(string value)
    {
        var patterns = new[]
        {
            @"(?:trip|travel|going|go)\s+to\s+([a-zA-Z\s]+?)(?:\s+in\s+\d+|\s+for\s+the|\s+next|\s+tomorrow|[?.!,]|$)",
            @"weather\s+(?:in|for)\s+([a-zA-Z\s]+?)(?:\s+in\s+\d+|\s+for\s+the|\s+next|\s+tomorrow|[?.!,]|$)",
            @"(?:in|for)\s+([a-zA-Z\s]+?)(?:\s+in\s+\d+|\s+for\s+the|\s+next|\s+tomorrow|[?.!,]|$)"
        };

        foreach (var pattern in patterns)
        {
            var match = Regex.Match(value, pattern, RegexOptions.IgnoreCase);
            if (!match.Success)
            {
                continue;
            }

            var city = match.Groups[1].Value.Trim();
            if (city.Length > 1 && !IsCommonWeatherPhrase(city))
            {
                return CultureInfo.CurrentCulture.TextInfo.ToTitleCase(city.ToLowerInvariant());
            }
        }

        return null;
    }

    private static bool IsCommonWeatherPhrase(string value)
    {
        var blocked = new[] { "rain", "wind", "weather", "umbrella", "jacket", "today", "tomorrow", "ten days" };
        return blocked.Any(item => value.Equals(item, StringComparison.OrdinalIgnoreCase));
    }

    private static string BuildAssistantAnswer(string question, AssistantRequest request, WeatherDisplayViewModel model)
    {
        if (model.Current is null)
        {
            return "I could not read the forecast data for that place yet.";
        }

        var forecast = model.Forecast;
        var availableDays = forecast.Count;
        var requestedDays = request.RequestedDays;
        var city = model.Current.CityName;
        var askedForExtendedForecast = requestedDays.HasValue && requestedDays.Value > availableDays;
        var rainyDays = forecast.Where(IsWetWeather).Select(day => day.Date.ToString("ddd, dd MMM", CultureInfo.InvariantCulture)).ToList();
        var bestDay = forecast
            .OrderBy(day => IsWetWeather(day) ? 1 : 0)
            .ThenBy(day => Math.Abs(((day.High + day.Low) / 2) - 22))
            .FirstOrDefault();
        var warmestDay = forecast.OrderByDescending(day => day.High).FirstOrDefault();
        var coolestDay = forecast.OrderBy(day => day.Low).FirstOrDefault();

        var summary = forecast.Count == 0
            ? "No daily forecast cards are available yet."
            : string.Join("; ", forecast.Select(day => $"{day.Date:ddd}: {day.Description}, {day.Low:0}-{day.High:0}°C"));

        var advice = new List<string>();
        if (rainyDays.Count > 0)
        {
            advice.Add($"Rain appears possible on {string.Join(", ", rainyDays)}. Pack an umbrella or rain jacket.");
        }
        else
        {
            advice.Add("Rain is not prominent in the available forecast, but still recheck before leaving.");
        }

        if (model.Current.WindSpeed >= 8)
        {
            advice.Add("Wind is worth watching, so plan for a light jacket and secure loose travel items.");
        }

        if (warmestDay is not null && warmestDay.High >= 28)
        {
            advice.Add($"The warmest available day is {warmestDay.Date:ddd, dd MMM} at about {warmestDay.High:0}°C, so carry water and sunscreen.");
        }

        if (coolestDay is not null && coolestDay.Low <= 15)
        {
            advice.Add($"The coolest available low is about {coolestDay.Low:0}°C on {coolestDay.Date:ddd, dd MMM}, so pack a warm layer.");
        }

        if (askedForExtendedForecast)
        {
            return $"For {city}, I can help with trip planning, but this app currently receives about {availableDays} days of forecast data from OpenWeatherMap. Your question asks for {requestedDays} days ahead, so I cannot give a reliable exact forecast for day {requestedDays} yet. Available outlook: {summary}. {string.Join(" ", advice)} Check again around 5 days before your trip for a more reliable forecast.";
        }

        if (question.Contains("climate", StringComparison.OrdinalIgnoreCase))
        {
            return $"{city} climate questions are best answered using long-term historical averages, while this app shows current and short-range forecast data. Right now the available forecast is: {summary}.";
        }

        if (question.Contains("beach", StringComparison.OrdinalIgnoreCase))
        {
            var beachDay = bestDay;
            return beachDay is null
                ? $"I do not have enough forecast data to judge beach conditions for {city} yet."
                : $"For a beach plan in {city}, {beachDay.Date:dddd, dd MMMM} looks like the best available option: {beachDay.Description}, around {beachDay.Low:0}-{beachDay.High:0}°C. Check wind and UV again before you go.";
        }

        if (question.Contains("hike", StringComparison.OrdinalIgnoreCase) || question.Contains("hiking", StringComparison.OrdinalIgnoreCase) || question.Contains("outside", StringComparison.OrdinalIgnoreCase) || question.Contains("outdoor", StringComparison.OrdinalIgnoreCase))
        {
            return rainyDays.Count > 0 || model.Current.WindSpeed >= 8
                ? $"For outdoor plans in {city}, be cautious. {string.Join(" ", advice)} Available outlook: {summary}."
                : $"Outdoor plans look reasonable in the available {city} forecast. Available outlook: {summary}. Still recheck before leaving.";
        }

        if (question.Contains("wear", StringComparison.OrdinalIgnoreCase) || question.Contains("clothes", StringComparison.OrdinalIgnoreCase) || question.Contains("clothing", StringComparison.OrdinalIgnoreCase))
        {
            return $"For {city}, dress around this outlook: {summary}. {string.Join(" ", advice)}";
        }

        if (question.Contains("best", StringComparison.OrdinalIgnoreCase) && bestDay is not null)
        {
            return $"For {city}, {bestDay.Date:dddd, dd MMMM} looks like the best available day: {bestDay.Description}, around {bestDay.Low:0}-{bestDay.High:0}°C. {string.Join(" ", advice)}";
        }

        if (question.Contains("umbrella", StringComparison.OrdinalIgnoreCase) || question.Contains("rain", StringComparison.OrdinalIgnoreCase))
        {
            return rainyDays.Count > 0
                ? $"Yes, for {city}, take an umbrella. Rain is possible on {string.Join(", ", rainyDays)}. Available outlook: {summary}."
                : $"For {city}, rain is not prominent in the available forecast. Available outlook: {summary}.";
        }

        return $"For {city}, here is the available forecast: {summary}. {string.Join(" ", advice)}";
    }

    private static bool IsWetWeather(DailyForecastViewModel day)
    {
        return day.ConditionCode is >= 200 and < 600
            || day.Description.Contains("rain", StringComparison.OrdinalIgnoreCase)
            || day.Description.Contains("storm", StringComparison.OrdinalIgnoreCase);
    }

    private void ApplyWeatherData(WeatherDisplayViewModel model, WeatherBundle data)
    {
        var condition = data.Current.Weather.FirstOrDefault() ?? new WeatherConditionInfo();
        var location = data.Location;
        var latitude = location?.Latitude != 0 ? location?.Latitude : data.Current.Coord.Latitude;
        var longitude = location?.Longitude != 0 ? location?.Longitude : data.Current.Coord.Longitude;
        var localNow = DateTimeOffset.Now;

        model.FromCache = data.FromCache;
        model.RetrievedAt = data.RetrievedAt;
        model.ThemeClass = GetThemeClass(condition.Id, condition.Icon);
        model.Current = new CurrentWeatherViewModel
        {
            CityName = !string.IsNullOrWhiteSpace(location?.Name) ? location.Name : data.Current.CityName,
            ExactLocationName = BuildExactLocationName(location),
            State = location?.State ?? string.Empty,
            Country = FormatCountry(!string.IsNullOrWhiteSpace(location?.Country) ? location.Country : data.Current.Sys.Country),
            CoordinatesText = $"{latitude.GetValueOrDefault().ToString("0.0000", CultureInfo.InvariantCulture)}, {longitude.GetValueOrDefault().ToString("0.0000", CultureInfo.InvariantCulture)}",
            CurrentDate = localNow.ToString("dddd, d MMMM", CultureInfo.InvariantCulture),
            CurrentTime = localNow.ToString("HH:mm", CultureInfo.InvariantCulture),
            Temperature = ConvertTemperature(data.Current.Main.Temperature, model.Unit),
            FeelsLike = ConvertTemperature(data.Current.Main.FeelsLike, model.Unit),
            Description = ToTitleCase(condition.Description),
            Humidity = data.Current.Main.Humidity,
            WindSpeed = data.Current.Wind.Speed,
            Pressure = data.Current.Main.Pressure,
            VisibilityKm = data.Current.Visibility / 1000.0,
            CloudCover = data.Current.Clouds.All,
            Sunrise = FormatUnixTime(data.Current.Sys.Sunrise),
            Sunset = FormatUnixTime(data.Current.Sys.Sunset),
            DayLength = FormatDayLength(data.Current.Sys.Sunrise, data.Current.Sys.Sunset),
            MoonPhase = GetMoonPhase(localNow.Date),
            Moonrise = localNow.Date.AddHours(18).AddMinutes(22).ToString("HH:mm", CultureInfo.InvariantCulture),
            Moonset = localNow.Date.AddDays(1).AddHours(5).AddMinutes(41).ToString("HH:mm", CultureInfo.InvariantCulture),
            AirQuality = FormatAirQuality(data.AirQuality?.List.FirstOrDefault()?.Main.Aqi),
            IconUrl = BuildIconUrl(condition.Icon),
            ConditionCode = condition.Id,
            Latitude = latitude.GetValueOrDefault(),
            Longitude = longitude.GetValueOrDefault()
        };

        model.Forecast = data.Forecast.List
            .GroupBy(item => DateOnly.FromDateTime(DateTimeOffset.FromUnixTimeSeconds(item.UnixTime).LocalDateTime))
            .Take(5)
            .Select(group =>
            {
                var dominant = group
                    .SelectMany(item => item.Weather)
                    .GroupBy(item => item.Id)
                    .OrderByDescending(item => item.Count())
                    .FirstOrDefault()?.FirstOrDefault() ?? new WeatherConditionInfo();

                return new DailyForecastViewModel
                {
                    Date = group.Key,
                    High = ConvertTemperature(group.Max(item => item.Main.TempMax), model.Unit),
                    Low = ConvertTemperature(group.Min(item => item.Main.TempMin), model.Unit),
                    FeelsLike = ConvertTemperature(group.Average(item => item.Main.FeelsLike), model.Unit),
                    Humidity = group.Average(item => item.Main.Humidity),
                    WindSpeed = group.Where(item => item.Wind.Speed > 0).Select(item => item.Wind.Speed).DefaultIfEmpty(data.Current.Wind.Speed).Average(),
                    Pressure = group.Average(item => item.Main.Pressure),
                    VisibilityKm = group.Where(item => item.Visibility > 0).Select(item => (double)item.Visibility).DefaultIfEmpty(data.Current.Visibility).Average() / 1000.0,
                    CloudCover = group.Average(item => item.Clouds.All),
                    RainProbability = group.Max(item => item.ProbabilityOfPrecipitation) * 100,
                    RainAmountMm = group.Sum(item => item.Rain.ThreeHours),
                    Description = ToTitleCase(dominant.Description),
                    IconUrl = BuildIconUrl(dominant.Icon),
                    ConditionCode = dominant.Id,
                    DetailSummary = BuildDailyForecastSummary(group.Key, dominant.Description, group.Min(item => item.Main.TempMin), group.Max(item => item.Main.TempMax), group.Where(item => item.Wind.Speed > 0).Select(item => item.Wind.Speed).DefaultIfEmpty(data.Current.Wind.Speed).Average(), group.Max(item => item.ProbabilityOfPrecipitation) * 100, group.Sum(item => item.Rain.ThreeHours)),
                    Timeline = BuildDailyTimeline(group, model.Unit, data.Current.Wind.Speed)
                };
            })
            .ToList();

        model.HourlyForecast = data.Forecast.List
            .Take(12)
            .Select(item =>
            {
                var hourlyCondition = item.Weather.FirstOrDefault() ?? new WeatherConditionInfo();
                return new HourlyForecastViewModel
                {
                    Time = DateTimeOffset.FromUnixTimeSeconds(item.UnixTime).LocalDateTime.ToString("HH:mm"),
                    Temperature = ConvertTemperature(item.Main.Temperature, model.Unit),
                    Humidity = item.Main.Humidity,
                    WindSpeed = data.Current.Wind.Speed,
                    Description = ToTitleCase(hourlyCondition.Description),
                    IconUrl = BuildIconUrl(hourlyCondition.Icon)
                };
            })
            .ToList();
    }

    private string GetSelectedUnit()
    {
        return WeatherUnits.Celsius;
    }

    private void AddToHistory(string city)
    {
        var history = GetHistory();
        history.RemoveAll(item => string.Equals(item, city, StringComparison.OrdinalIgnoreCase));
        history.Insert(0, city);
        HttpContext.Session.SetString(HistorySessionKey, string.Join("|", history.Take(5)));
    }

    private List<string> GetHistory()
    {
        return (HttpContext.Session.GetString(HistorySessionKey) ?? string.Empty)
            .Split('|', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
            .Take(5)
            .ToList();
    }

    private static double ConvertTemperature(double celsius, string unit)
    {
        return unit switch
        {
            WeatherUnits.Fahrenheit => (celsius * 9 / 5) + 32,
            WeatherUnits.Kelvin => celsius + 273.15,
            _ => celsius
        };
    }

    private static string BuildIconUrl(string icon)
    {
        return string.IsNullOrWhiteSpace(icon)
            ? string.Empty
            : $"https://openweathermap.org/img/wn/{icon}@2x.png";
    }

    private static string BuildDailyForecastSummary(DateOnly date, string description, double low, double high, double windSpeed, double rainProbability, double rainAmount)
    {
        var advice = rainProbability >= 55 || rainAmount >= 1
            ? "Keep rain protection nearby."
            : windSpeed >= 8
            ? "Plan for noticeable wind."
            : high >= 28
                ? "Hydrate and use sun protection."
                : low <= 12
                    ? "Carry a warm layer."
                    : "Conditions look comfortable for everyday plans.";

        return $"{date:dddd}: {ToTitleCase(description)}, {low:0}-{high:0}°C. Rain chance {rainProbability:0}% with {rainAmount:0.#} mm expected. {advice}";
    }

    private static List<DailyTimelinePeriodViewModel> BuildDailyTimeline(IEnumerable<ForecastItemInfo> items, string unit, double fallbackWindSpeed)
    {
        var periods = new[]
        {
            new TimelinePeriod("Morning", "06:00-11:59", 6, 12),
            new TimelinePeriod("Afternoon", "12:00-16:59", 12, 17),
            new TimelinePeriod("Evening", "17:00-20:59", 17, 21),
            new TimelinePeriod("Night", "21:00-05:59", 21, 30)
        };

        return periods.Select(period =>
        {
            var periodItems = items
                .Where(item =>
                {
                    var hour = DateTimeOffset.FromUnixTimeSeconds(item.UnixTime).LocalDateTime.Hour;
                    var normalizedHour = hour < 6 ? hour + 24 : hour;
                    return normalizedHour >= period.StartHour && normalizedHour < period.EndHour;
                })
                .ToList();

            if (periodItems.Count == 0)
            {
                periodItems = items.ToList();
            }

            var condition = periodItems
                .SelectMany(item => item.Weather)
                .GroupBy(item => item.Id)
                .OrderByDescending(item => item.Count())
                .FirstOrDefault()?.FirstOrDefault() ?? new WeatherConditionInfo();

            return new DailyTimelinePeriodViewModel
            {
                Period = period.Name,
                TimeRange = period.TimeRange,
                Temperature = ConvertTemperature(periodItems.Average(item => item.Main.Temperature), unit),
                RainProbability = periodItems.Max(item => item.ProbabilityOfPrecipitation) * 100,
                RainAmountMm = periodItems.Sum(item => item.Rain.ThreeHours),
                WindSpeed = periodItems.Where(item => item.Wind.Speed > 0).Select(item => item.Wind.Speed).DefaultIfEmpty(fallbackWindSpeed).Average(),
                Description = ToTitleCase(condition.Description),
                IconUrl = BuildIconUrl(condition.Icon)
            };
        }).ToList();
    }

    private sealed record TimelinePeriod(string Name, string TimeRange, int StartHour, int EndHour);

    private static string ToTitleCase(string value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return "Weather data unavailable";
        }

        return string.Join(' ', value.Split(' ', StringSplitOptions.RemoveEmptyEntries)
            .Select(word => char.ToUpperInvariant(word[0]) + word[1..]));
    }

    private static string FormatUnixTime(long unixTime)
    {
        return unixTime <= 0
            ? "Unavailable"
            : DateTimeOffset.FromUnixTimeSeconds(unixTime).LocalDateTime.ToString("HH:mm");
    }

    private static string FormatAirQuality(int? aqi)
    {
        return aqi switch
        {
            1 => "Good",
            2 => "Fair",
            3 => "Moderate",
            4 => "Poor",
            5 => "Very Poor",
            _ => "Unavailable"
        };
    }

    private static string FormatDayLength(long sunrise, long sunset)
    {
        if (sunrise <= 0 || sunset <= 0 || sunset <= sunrise)
        {
            return "Unavailable";
        }

        var length = TimeSpan.FromSeconds(sunset - sunrise);
        return $"{(int)length.TotalHours}h {length.Minutes}m";
    }

    private static string GetMoonPhase(DateTime date)
    {
        var knownNewMoon = new DateTime(2000, 1, 6);
        var days = (date - knownNewMoon).TotalDays;
        var lunarAge = days % 29.53058867;
        if (lunarAge < 1.85) return "New Moon";
        if (lunarAge < 5.54) return "Waxing Crescent";
        if (lunarAge < 9.23) return "First Quarter";
        if (lunarAge < 12.92) return "Waxing Gibbous";
        if (lunarAge < 16.61) return "Full Moon";
        if (lunarAge < 20.30) return "Waning Gibbous";
        if (lunarAge < 23.99) return "Last Quarter";
        if (lunarAge < 27.68) return "Waning Crescent";
        return "New Moon";
    }

    private static string FormatCountry(string countryCode)
    {
        if (string.IsNullOrWhiteSpace(countryCode))
        {
            return string.Empty;
        }

        if (countryCode.Length != 2)
        {
            return countryCode;
        }

        try
        {
            return new RegionInfo(countryCode).EnglishName;
        }
        catch
        {
            return countryCode;
        }
    }

    private static string BuildExactLocationName(GeoLocationInfo? location)
    {
        if (location is null)
        {
            return string.Empty;
        }

        var parts = new[] { location.Road, location.Suburb, location.CityDistrict, location.Name }
            .Where(part => !string.IsNullOrWhiteSpace(part))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .Take(4);

        var compactName = string.Join(", ", parts);
        if (!string.IsNullOrWhiteSpace(compactName))
        {
            return compactName;
        }

        return location.DisplayName;
    }

    private static string GetThemeClass(int conditionCode, string icon)
    {
        if (icon.EndsWith('n'))
        {
            return "theme-night";
        }

        return conditionCode switch
        {
            >= 200 and < 300 => "theme-storm",
            >= 300 and < 600 => "theme-rain",
            >= 600 and < 700 => "theme-snow",
            >= 700 and < 800 => "theme-haze",
            800 => "theme-clear",
            > 800 => "theme-clouds",
            _ => "theme-default"
        };
    }

    private sealed record AssistantRequest(string? City, int? RequestedDays);
}
