export interface WeatherInfo {
    sys: {
        country: string;
        sunset: number;
    };
    name: {
        city: string;
    };
    main: {
        temp: number;
        pressure: number;
    };
    weather: [{
        main: string;
        icon: string;
    }]
}