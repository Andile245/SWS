using System.Text.Json.Serialization;

namespace SmartWeatherSystem.Models.Weather;

public sealed class CurrentWeatherApiResponse
{
    [JsonPropertyName("name")]
    public string CityName { get; set; } = string.Empty;

    [JsonPropertyName("sys")]
    public SystemInfo Sys { get; set; } = new();

    [JsonPropertyName("main")]
    public MainWeatherInfo Main { get; set; } = new();

    [JsonPropertyName("weather")]
    public List<WeatherConditionInfo> Weather { get; set; } = [];

    [JsonPropertyName("wind")]
    public WindInfo Wind { get; set; } = new();

    [JsonPropertyName("coord")]
    public CoordinateInfo Coord { get; set; } = new();

    [JsonPropertyName("clouds")]
    public CloudInfo Clouds { get; set; } = new();

    [JsonPropertyName("visibility")]
    public int Visibility { get; set; }

}

public sealed class ForecastApiResponse
{
    [JsonPropertyName("list")]
    public List<ForecastItemInfo> List { get; set; } = [];
}

public sealed class ForecastItemInfo
{
    [JsonPropertyName("dt")]
    public long UnixTime { get; set; }

    [JsonPropertyName("main")]
    public MainWeatherInfo Main { get; set; } = new();

    [JsonPropertyName("weather")]
    public List<WeatherConditionInfo> Weather { get; set; } = [];

    [JsonPropertyName("wind")]
    public WindInfo Wind { get; set; } = new();

    [JsonPropertyName("clouds")]
    public CloudInfo Clouds { get; set; } = new();

    [JsonPropertyName("visibility")]
    public int Visibility { get; set; }

    [JsonPropertyName("pop")]
    public double ProbabilityOfPrecipitation { get; set; }

    [JsonPropertyName("rain")]
    public RainInfo Rain { get; set; } = new();
}

public sealed class MainWeatherInfo
{
    [JsonPropertyName("temp")]
    public double Temperature { get; set; }

    [JsonPropertyName("feels_like")]
    public double FeelsLike { get; set; }

    [JsonPropertyName("temp_min")]
    public double TempMin { get; set; }

    [JsonPropertyName("temp_max")]
    public double TempMax { get; set; }

    [JsonPropertyName("humidity")]
    public int Humidity { get; set; }

    [JsonPropertyName("pressure")]
    public int Pressure { get; set; }
}

public sealed class WeatherConditionInfo
{
    [JsonPropertyName("id")]
    public int Id { get; set; }

    [JsonPropertyName("main")]
    public string Main { get; set; } = string.Empty;

    [JsonPropertyName("description")]
    public string Description { get; set; } = string.Empty;

    [JsonPropertyName("icon")]
    public string Icon { get; set; } = string.Empty;
}

public sealed class WindInfo
{
    [JsonPropertyName("speed")]
    public double Speed { get; set; }
}

public sealed class SystemInfo
{
    [JsonPropertyName("country")]
    public string Country { get; set; } = string.Empty;

    [JsonPropertyName("sunrise")]
    public long Sunrise { get; set; }

    [JsonPropertyName("sunset")]
    public long Sunset { get; set; }
}

public sealed class CoordinateInfo
{
    [JsonPropertyName("lat")]
    public double Latitude { get; set; }

    [JsonPropertyName("lon")]
    public double Longitude { get; set; }
}

public sealed class CloudInfo
{
    [JsonPropertyName("all")]
    public int All { get; set; }
}

public sealed class RainInfo
{
    [JsonPropertyName("3h")]
    public double ThreeHours { get; set; }
}

public sealed class AirQualityApiResponse
{
    [JsonPropertyName("list")]
    public List<AirQualityItemInfo> List { get; set; } = [];
}

public sealed class AirQualityItemInfo
{
    [JsonPropertyName("main")]
    public AirQualityMainInfo Main { get; set; } = new();
}

public sealed class AirQualityMainInfo
{
    [JsonPropertyName("aqi")]
    public int Aqi { get; set; }
}

public sealed class GeoLocationInfo
{
    [JsonPropertyName("name")]
    public string Name { get; set; } = string.Empty;

    [JsonPropertyName("state")]
    public string State { get; set; } = string.Empty;

    [JsonPropertyName("country")]
    public string Country { get; set; } = string.Empty;

    [JsonPropertyName("lat")]
    public double Latitude { get; set; }

    [JsonPropertyName("lon")]
    public double Longitude { get; set; }

    public string DisplayName { get; set; } = string.Empty;
    public string Road { get; set; } = string.Empty;
    public string Suburb { get; set; } = string.Empty;
    public string CityDistrict { get; set; } = string.Empty;
}

public sealed class NominatimReverseResponse
{
    [JsonPropertyName("display_name")]
    public string DisplayName { get; set; } = string.Empty;

    [JsonPropertyName("address")]
    public NominatimAddress Address { get; set; } = new();
}

public sealed class NominatimAddress
{
    [JsonPropertyName("road")]
    public string Road { get; set; } = string.Empty;

    [JsonPropertyName("suburb")]
    public string Suburb { get; set; } = string.Empty;

    [JsonPropertyName("neighbourhood")]
    public string Neighbourhood { get; set; } = string.Empty;

    [JsonPropertyName("city_district")]
    public string CityDistrict { get; set; } = string.Empty;

    [JsonPropertyName("city")]
    public string City { get; set; } = string.Empty;

    [JsonPropertyName("town")]
    public string Town { get; set; } = string.Empty;

    [JsonPropertyName("village")]
    public string Village { get; set; } = string.Empty;

    [JsonPropertyName("state")]
    public string State { get; set; } = string.Empty;

    [JsonPropertyName("country")]
    public string Country { get; set; } = string.Empty;
}
