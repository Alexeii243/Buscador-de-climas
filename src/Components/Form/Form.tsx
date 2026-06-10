import {countries} from "../../Data/countries.ts";
import styles from "./Form.module.css";
import {useState} from "react";
import type {serachType} from "../../Types";
import Alert from "../Alert/Alert.tsx";

type formprops = {
    fetchWeather: (search: serachType) => Promise<void>
}
export default function Form({fetchWeather}: formprops) {
    const[search, setSearch] = useState<serachType>({
        city: '',
        country: ''
    })
    const handlechange = (e: React.ChangeEvent<HTMLInputElement>| React.ChangeEvent<HTMLSelectElement>)=>{
         setSearch({
             ...search,
             [e.target.name]: e.target.value
         })
    }

    const [alert, setAlert] = useState<string[]>([])
    const handlesubmit = (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        if(Object.values(search).includes('')){
            setAlert(['Todos los campos son obligatorios'])
            return
        }
        fetchWeather(search)
    }
    return (
      <form className={styles.form}
      onSubmit={handlesubmit}>
          {alert && <Alert>{alert}</Alert>}
          <div className={styles.field}>
              <label htmlFor="city">
                 Ciudad
              </label>
          <input
          id="city"
          type="text"
          name="city"
          placeholder="Ciudad"
          value={search.city}
          onChange={handlechange}/>
          </div>
          <div className={styles.field}>
              <label htmlFor="city">Pais</label>
              <select
              id="country"
              value={search.country}
              onChange={handlechange}
              name="country">
              <option value="">Seleccione un pais</option>
              {countries.map((country) => (
                  <option
                  key={country.code}
                  value={country.code}>
                      {country.name}
                  </option>
              ))}
              </select>
          </div>
          <input className={styles.submit} type="submit" value="Buscar"/>
      </form>
    )
}