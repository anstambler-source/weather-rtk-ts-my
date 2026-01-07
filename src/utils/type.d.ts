export interface weatherInfo {
    country: string;
    city: string;
    temp: number;
    pressure: number;
    sunset: number;
    nameWeather: string;
    icon: string;
}

export interface WeatherInfoResponse {
    sys: {
        country: string;
        sunset: number;
    };
    name: string;
    main: {
        temp: number;
        pressure: number;
    };
    weather: [{
        main: string;
        icon: string;
    }]
}