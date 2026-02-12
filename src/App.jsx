import React, {useEffect, useRef, useState} from "react"
import Header from "./components/Header/Header.jsx"
import SearchSection from "./components/SearchSection/SearchSection.jsx"
import NoResults from "./components/NoResults/NoResults.jsx"
import CurrentWeather from "./components/CurrentWeather/CurrentWeather.jsx"
import HourlyForecast from "./components/HourlyForecast/HourlyForecast.jsx"

const API_KEY = "6e551d27a2bc4fdfa0e100823250911"

const weatherCodes = {
  clear: [1000],
  clouds: [1003, 1006, 1009],
  mist: [1030, 1135, 1147],
  rain: [1063, 1150, 1153, 1168, 1171, 1180, 1183, 1198, 1201, 1240, 1243, 1246, 1273, 1276],
  moderate_heavy_rain: [1186, 1189, 1192, 1195, 1243, 1246],
  snow: [1066, 1069, 1072, 1114, 1117, 1204, 1207, 1210, 1213, 1216, 1219, 1222, 1225, 1237, 1249, 1252, 1255, 1258, 1261, 1264, 1279, 1282],
  thunder: [1087, 1279, 1282],
  thunder_rain: [1273, 1276]
}

const getIconKeyByCode = (code) => {
  const key = Object.keys(weatherCodes).find(name =>
    weatherCodes[name].includes(code)
  )
  return key || "no-result"
}

const App = () => {
  const [searchTerm, setSearchTerm] = useState("London")
  const [lastQuery, setLastQuery] = useState("London")
  const [currentWeather, setCurrentWeather] = useState({
    temperature: "00",
    description: "Weather description",
    icon: "no-result"
  })
  const [hourlyItems, setHourlyItems] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [autoLabel, setAutoLabel] = useState("Updated automatically")
  const [isAutoUpdating, setIsAutoUpdating] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    document.body.classList.toggle("show-no-results", hasError)
  }, [hasError])

  const fetchWeather = async (query) => {
    const trimmed = query.trim()
    if (!trimmed) return false

    if (window.innerWidth <= 768 && inputRef.current) inputRef.current.blur()

    setIsLoading(true)
    setHasError(false)

    try {
      const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(trimmed)}&days=2`
      const response = await fetch(url)
      const data = await response.json()

      const temperature = Math.floor(data.current.temp_c)
      const description = data.current.condition.text
      const iconKey = getIconKeyByCode(data.current.condition.code)

      const days = Array.isArray(data.forecast && data.forecast.forecastday)
        ? data.forecast.forecastday
        : []

      const allHours = days.flatMap(day =>
        Array.isArray(day.hour) ? day.hour : []
      )

      const sortedHours = allHours
        .map(hour => ({...hour, timestamp: new Date(hour.time).getTime()}))
        .sort((a, b) => a.timestamp - b.timestamp)

      const now = Date.now()
      const startIndex = sortedHours.findIndex(hour => hour.timestamp >= now)
      const safeStartIndex = startIndex === -1 ? 0 : startIndex

      const next24 = sortedHours
        .slice(safeStartIndex, safeStartIndex + 24)
        .map(item => ({
          ...item,
          iconKey: getIconKeyByCode(item.condition.code)
        }))

      setCurrentWeather({temperature, description, icon: iconKey})
      setHourlyItems(next24)
      setSearchTerm(data.location.name)
      setLastQuery(data.location.name)
      setAutoLabel("Updated automatically")

      return true
    } catch {
      setHasError(true)
      return false
    } finally {
      setIsLoading(false)
      setIsAutoUpdating(false)
    }
  }

  useEffect(() => {
    fetchWeather("London")
  }, [])

  const handleSubmitSearch = () => {
    fetchWeather(searchTerm)
  }

  const handleUseLocation = () => {
    if (!navigator.geolocation) return

    navigator.geolocation.getCurrentPosition(
      position => {
        const {latitude, longitude} = position.coords
        const query = `${latitude},${longitude}`
        setLastQuery(query)

        fetchWeather(query).then(success => {
          if (success && window.innerWidth >= 768 && inputRef.current) {
            inputRef.current.focus()
          }
        })
      },
      () => {
        alert("Location access denied. Please enable permissions to use this feature.")
      }
    )
  }

  const handleAutoUpdate = () => {
    if (!lastQuery) return

    setIsAutoUpdating(true)
    setAutoLabel("Refreshing...")

    fetchWeather(lastQuery).then(success => {
      setAutoLabel(success ? "Fresh data synced" : "Tap to retry")
    })
  }

  return (
    <main className="page">
      <Header
        subtitle="Dark blue background, icon set, unique mechanics, as if you were in a video game from the 90s."
        onAutoUpdate={handleAutoUpdate}
        autoLabel={autoLabel}
        isAutoUpdating={isAutoUpdating}
      />
      <div className="container">
        <SearchSection
          value={searchTerm}
          onChange={setSearchTerm}
          onSubmit={handleSubmitSearch}
          onUseLocation={handleUseLocation}
          inputRef={inputRef}
          isLoading={isLoading}
        />
        <NoResults />
        <div className="weather-section">
          <CurrentWeather
            temperature={currentWeather.temperature}
            description={currentWeather.description}
            icon={currentWeather.icon}
          />
          <HourlyForecast items={hourlyItems} />
        </div>
      </div>
    </main>
  )
}

export default App