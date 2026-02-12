import './HourlyForecast.css'
import {icons} from '../../icons/icons.js'

const HourlyForecast = ({items}) => {
  return (
    <>
      <div className="section-title">
        <p>Next 24 hours</p>
        <div className="divider" />
      </div>
      <div className="hourly-weather">
        <ul className="weather-list">
          {items.map(item => {
            const temperature = Math.floor(item.temp_c);
            const time = item.time.split(" ")[1].substring(0, 5);
            const iconKey = item.iconKey; // должен совпадать с ключами в icons.js
            return (
              <li
                className="weather-item"
                key={item.time}
              >
                <p className="time">{time}</p>
                <img
                  src={icons[iconKey]}
                  className="weather-icon"
                  alt={item.condition.text}
                />
                <p className="temperature">{temperature}°</p>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  )
}

export default HourlyForecast