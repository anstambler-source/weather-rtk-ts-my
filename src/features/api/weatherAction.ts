import {api_key, base_url} from "../../utils/constans.ts";
import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import type {weatherInfo, WeatherInfoResponse} from "../../utils/type";

export const weatherApi = createApi({
    reducerPath: 'weatherApi',
    baseQuery: fetchBaseQuery({baseUrl: base_url}),
    keepUnusedDataFor: 10, // храню кэш 10 секунд, если компонент с этими данными размонтирован
    endpoints: (builder) => ({
        getWeatherByCity: builder.query<weatherInfo, string>({
            query: (city) => `?q=${city}&appid=${api_key}&units=metric`,
            transformResponse: (data: WeatherInfoResponse)=> ({
                city: data.name,
                country: data.sys.country,
                temp: data.main.temp,
                pressure: data.main.pressure,
                sunset: data.sys.sunset * 1000,
                nameWeather: data.weather[0].main,
                icon: data.weather[0].icon
            })
        })
    })
})

export const {useGetWeatherByCityQuery} = weatherApi