import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"
import './WeatherApp.css'

const WeatherApp = () =>{
    const [weatherInfo, setWeatherInfo] = useState({
        city:"Delhi",       
feelsLike: 24,
humidity: 57,
temp: 24.05,
tempMax: 24.05,
tempMin: 24.05,
weather:"haze",


    })


    let updateInfo = (newInfo) =>{
        setWeatherInfo(newInfo);

}
    return (
        <div  className="weather-app"> 
        <h2>Weather App by</h2>
        <SearchBox updateInfo={updateInfo}/>
        <InfoBox info={weatherInfo} />
        
        </div>
    )
}
export default WeatherApp