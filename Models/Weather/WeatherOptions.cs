namespace SmartWeatherSystem.Models.Weather;

public sealed class WeatherOptions
{
    public string ApiKey { get; set; } = string.Empty;
    public int CacheExpiryMinutes { get; set; } = 30;
    public int TimeoutSeconds { get; set; } = 20;
    public bool EnableDemoDataWhenApiKeyMissing { get; set; } = true;
}
