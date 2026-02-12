# Weather App (React + Vite)

## Implementation Overview

- Built with React 18 and Vite, mounted at `#root` from `src/main.jsx`.
- UI is composed from `Header`, `SearchSection`, `NoResults`, `CurrentWeather`,
  and `HourlyForecast` components, all orchestrated by `src/App.jsx`.
- Styling and layout are defined in the existing `style.css`, linked from
  `index.html` and reused by the React components.
- Weather condition icons are served from the `icons` directory and referenced
  directly in JSX, keeping the original icon set and visual design.

## How to Run

1. Install dependencies:
    - `npm install`
2. Set your WeatherAPI key:
    - Create a `.env` file in the project root.
    - Add: `VITE_WEATHER_API_KEY=YOUR_KEY`
3. Start the dev server:
    - `npm run dev`
    - Open the shown URL (usually `http://localhost:5173`).

## How It Works With WeatherAPI

- All data is loaded from WeatherAPI’s `forecast.json` endpoint:
  `https://api.weatherapi.com/v1/forecast.json`.
- Query parameters:
    - `key=<YOUR_KEY>`
    - `q=<city name or "latitude,longitude">`
    - `days=2` so the app can build a rolling 24-hour forecast from
      `forecast.forecastday[0-1].hour`.
- `current` is used for the main temperature, description, and icon; the hourly
  list is filtered down to the next 24 hours and rendered in `HourlyForecast`.

