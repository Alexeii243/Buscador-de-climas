import type {Wheaters} from "../../Hooks/useWeather"
import {formatTemperature} from "../../Helpers";
import styles from "./Weatherdetails.module.css"

type WeatherdetailsProps = {
    weather: Wheaters
}

export default function Weatherdetails({weather}: WeatherdetailsProps) {
    return (
        <div className={styles.container}>
          <h2> Clima de: {weather.name} </h2>
            <p className={styles.current}>{formatTemperature(weather.main.temp)}&deg;C</p>
            <div className={styles.temperatures}>
                <p>Min: <span>{formatTemperature(weather.main.temp_min)}&deg;C</span> </p>
                  <p>  Max: <span>{formatTemperature(weather.main.temp_max)}&deg;C</span></p>

            </div>
        </div>
    )
}