namespace SmartWeatherSystem.Models.Weather;

public sealed class WeatherDisplayViewModel
{
    public string? CityQuery { get; set; }
    public string Unit { get; set; } = WeatherUnits.Celsius;
    public string? Message { get; set; }
    public string ThemeClass { get; set; } = "theme-default";
    public bool FromCache { get; set; }
    public bool IsDemoData { get; set; }
    public DateTimeOffset? RetrievedAt { get; set; }
    public List<string> SearchHistory { get; set; } = [];
    public CurrentWeatherViewModel? Current { get; set; }
    public List<DailyForecastViewModel> Forecast { get; set; } = [];
    public List<HourlyForecastViewModel> HourlyForecast { get; set; } = [];
}

public sealed class WeatherCompareViewModel
{
    public string? FirstCityQuery { get; set; }
    public string? SecondCityQuery { get; set; }
    public string? Message { get; set; }
    public WeatherDisplayViewModel? FirstCity { get; set; }
    public WeatherDisplayViewModel? SecondCity { get; set; }
}

public sealed class CurrentWeatherViewModel
{
    public string CityName { get; set; } = string.Empty;
    public string ExactLocationName { get; set; } = string.Empty;
    public string Country { get; set; } = string.Empty;
    public string State { get; set; } = string.Empty;
    public string CoordinatesText { get; set; } = string.Empty;
    public string CurrentDate { get; set; } = string.Empty;
    public string CurrentTime { get; set; } = string.Empty;
    public bool IsBrowserLocation { get; set; }
    public double? LocationAccuracyMeters { get; set; }
    public double Temperature { get; set; }
    public double FeelsLike { get; set; }
    public string Description { get; set; } = string.Empty;
    public int Humidity { get; set; }
    public double WindSpeed { get; set; }
    public int Pressure { get; set; }
    public double VisibilityKm { get; set; }
    public int CloudCover { get; set; }
    public string Sunrise { get; set; } = "Unavailable";
    public string Sunset { get; set; } = "Unavailable";
    public string DayLength { get; set; } = "Unavailable";
    public string MoonPhase { get; set; } = "Waxing";
    public string Moonrise { get; set; } = "18:22";
    public string Moonset { get; set; } = "05:41";
    public string UvIndex { get; set; } = "Unavailable";
    public string AirQuality { get; set; } = "Unavailable";
    public string IconUrl { get; set; } = string.Empty;
    public int ConditionCode { get; set; }
    public double Latitude { get; set; }
    public double Longitude { get; set; }
}

public sealed class DailyForecastViewModel
{
    public DateOnly Date { get; set; }
    public double High { get; set; }
    public double Low { get; set; }
    public double FeelsLike { get; set; }
    public double Humidity { get; set; }
    public double WindSpeed { get; set; }
    public double Pressure { get; set; }
    public double VisibilityKm { get; set; }
    public double CloudCover { get; set; }
    public double RainProbability { get; set; }
    public double RainAmountMm { get; set; }
    public string Description { get; set; } = string.Empty;
    public string IconUrl { get; set; } = string.Empty;
    public int ConditionCode { get; set; }
    public string DetailSummary { get; set; } = string.Empty;
    public List<DailyTimelinePeriodViewModel> Timeline { get; set; } = [];
}

public sealed class DailyTimelinePeriodViewModel
{
    public string Period { get; set; } = string.Empty;
    public string TimeRange { get; set; } = string.Empty;
    public double Temperature { get; set; }
    public double RainProbability { get; set; }
    public double RainAmountMm { get; set; }
    public double WindSpeed { get; set; }
    public string Description { get; set; } = string.Empty;
    public string IconUrl { get; set; } = string.Empty;
}

public sealed class HourlyForecastViewModel
{
    public string Time { get; set; } = string.Empty;
    public double Temperature { get; set; }
    public double Humidity { get; set; }
    public double WindSpeed { get; set; }
    public string Description { get; set; } = string.Empty;
    public string IconUrl { get; set; } = string.Empty;
}

public static class WeatherUnits
{
    public const string Celsius = "C";
    public const string Fahrenheit = "F";
    public const string Kelvin = "K";
}
