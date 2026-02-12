import './CurrentWeather.css'
import {icons} from '../../icons/icons.js'

const CurrentWeather = ({temperature, description, icon}) => {
  return (
    <div className="current-weather">
      <img
        src={icons[icon]}
        alt={description || "Weather icon"}
        className="weather-icon"
      />
      <h2 className="temperature">
        {temperature}<span>°C</span>
      </h2>
      <h5 className="description">{description}</h5>
    </div>
  )
}

export default CurrentWeather