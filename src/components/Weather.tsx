import {icon_url} from "../utils/constans.ts";
import {useAppSelector} from "../app/hooks.ts";

const Weather = () => {
    const message = useAppSelector(state => state.message);
    const weather = useAppSelector(state => state.weather);

    if (message) {
        return (
            <div className={'error'}>{message}</div>
        )
    }
    return (
        <div className={'infoWeath d-flex justify-content-between'}>
            <div>
                <p>Location: {weather.sys.country} {weather.name.city}</p>
                <p>Temp: {weather.main.temp}</p>
                <p>Pressure: {weather.main.pressure}</p>
                <p>Sunset: {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}</p>
            </div>
            <div>
                <img src={`${icon_url}/${weather.weather[0].icon}@2x.png`} alt={weather.weather[0].main} />
                <p className={'text-center fst-italic fs-5'}>{weather.weather[0].main}</p>
            </div>
        </div>
    )
}

export default Weather;