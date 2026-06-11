import styles from './App.module.css'
import Form from "./Components/Form/Form.tsx";
import useWeather from "./Hooks/useWeather.ts";
import Weatherdetails from "./Components/WeatherDetails/Weatherdetails.tsx";
import Spinner from "./Components/Spinner/Spinner.tsx";
import Alert from "./Components/Alert/Alert.tsx";

function App() {
console.log(import.meta.env.VITE_API_KEY)
    const {weather, fetchWeather, isEmpty, loading,notfound} = useWeather()

  return (
    <>
      <h1 className={styles.title}>Buscador de climas</h1>
        <div className={styles.container}>
            <Form
            fetchWeather={fetchWeather}/>
            {loading && <Spinner/>}
            {isEmpty &&  <Weatherdetails
                weather={weather}
            />  }
            {notfound && <Alert>No se encontro la ciudad</Alert>}


        </div>
    </>
  )
}

export default App
