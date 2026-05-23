import { useEffect, useState ,useRef } from 'react'
import './App.css'
import clear_icon from "./assets/clear.png"
import cloud_icon from "./assets/cloud.png"
import drizzle_icon from "./assets/drizzle.png"
import humidity_icon from "./assets/humidity.png"
import rain_icon from "./assets/rain.png"
import snow_icon from "./assets/snow.png"
import wind_icon from "./assets/wind.png"

function App() {
  const [weatherData, setWeatherData] = useState(false)
  const inputRef= useRef()
  const all_icons={
    "01d": clear_icon,
    "01n": clear_icon,
    "02d":cloud_icon, 
    "02n":cloud_icon, 
    "03d":cloud_icon, 
    "04d":drizzle_icon, 
    "04n":drizzle_icon, 
    "09d":rain_icon, 
    "09n":rain_icon, 
    "10d":rain_icon, 
    "10n":rain_icon, 
    "13d":snow_icon, 
    "13n":snow_icon, 
  }
  const search = async (city) => {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=fdf6b8cfead415444ad897152f7de628`

    const response = await fetch(url)
    const data = await response.json()
    console.log(data)
    const icon =all_icons[data.weather[0].icon] || clear_icon
    setWeatherData({
      humidity:data.main.humidity,
      temp:Math.floor(data.main.temp),
      windSpeed:data.wind.speed,
      location:data.name,
      icon: icon,
    })
  } catch (error) {
    console.log(error)
  }
}
  useEffect(()=>{
     search("korea")
  },[])
  return (
   <div className='app' >
    <div className="search-bar">
    <input ref={inputRef} className='input-box' type="text" placeholder='Search'/>
    <a href='#' onClick={()=>search(inputRef.current.value)} className="search"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" height="20px"><path fill="grey" d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z"/></svg></a>
    </div>
    <img src={weatherData.icon} alt="" className='weather-icon' />
    <p className='temperature'>{weatherData.temp}°C</p>
    <p className='location'>{weatherData.location}</p>
    <div className="weather-data">
      <div className="col">
        <img src={humidity_icon} alt="" />
        <div>
      <p>{weatherData.humidity} %</p>
      <span>Humidity</span>
        </div>
      </div>
      <div className="col">
        <img src={wind_icon} alt="" />
        <div>
      <p>{weatherData.windSpeed}km/h</p>
      <span>Wind Speed</span>
        </div>
      </div>
    </div>
    </div>
  )
}

export default App
