import axios from "axios";
import {z} from "zod"
import type {serachType} from "../Types";
import {useState} from "react";
import {useMemo} from "react";

const Weathers= z.object({
    name: z.string(),
    main: z.object({
        temp: z.number(),
        temp_min: z.number(),
        temp_max: z.number(),
    })
})

const initialstate = {
    name:'',
    main:{
        temp:0,
        temp_min:0,
        temp_max:0,
    }
}
 export type Wheaters = z.infer<typeof Weathers>
export default function useWeather() {

    const [weather, setWeather] = useState<Wheaters>(initialstate)
 const [loading, setLoading] = useState<boolean>(false)
    const [notfound, setNotfound] = useState(false)

    const fetchWeather =  async (search:serachType)=>{
        const API_KEY = import.meta.env.VITE_API_KEY
        setLoading(true)
        setWeather(initialstate)
        setNotfound(false)
        try {
            const GeoUrl=`http://api.openweathermap.org/geo/1.0/direct?q=${search.city},${search.country}&appid=${API_KEY}`
            const {data} = await axios.get(GeoUrl)

          if(!data[0]){
                setNotfound(true)
              console.log(data)
              console.log('no se encontro la ciudad')
                return
            }

            const lat = data[0].lat
            const lon = data[0].lon
            const WeatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}
    `
            const {data: weatherData} = await axios.get(WeatherUrl)

            const result= Weathers.safeParse(weatherData)

            if (result.success){
                setWeather(result.data)
            }
       }
       catch (error) {
           console.log(error)
       } finally {
           setLoading(false)

       }
    }
    const isEmpty = useMemo(()=>weather.name, [weather])

    return{
        weather,
        loading,
        notfound,
  fetchWeather,
        isEmpty
    }
}
