import { useEffect, useState } from 'react'
import { weatherCodeLabels } from '../utils/weatherCodes'

function WeatherCard() {
  const [weather, setWeather] = useState({
    status: 'loading',
    data: null,
    location: null,
    error: '',
  })

  useEffect(() => {
    const setUnsupportedLocation = async () => {
      setWeather({
        status: 'error',
        data: null,
        location: null,
        error: 'Location is not supported by this browser.',
      })
    }

    if (!navigator.geolocation) {
      setUnsupportedLocation()
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords

        try {
          const [weatherResponse, locationResponse] = await Promise.all([
            fetch(
              `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`,
            ),
            fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
            ),
          ])

          if (!weatherResponse.ok) {
            throw new Error('Weather request failed')
          }

          const data = await weatherResponse.json()
          const locationData = locationResponse.ok ? await locationResponse.json() : null
          const cityName =
            locationData?.city ||
            locationData?.locality ||
            locationData?.principalSubdivision ||
            'Your Location'

          setWeather({
            status: 'success',
            data: data.current,
            location: {
              city: cityName,
              country: locationData?.countryName,
              latitude,
              longitude,
            },
            error: '',
          })
        } catch {
          setWeather({
            status: 'error',
            data: null,
            location: null,
            error: 'Live weather is unavailable right now.',
          })
        }
      },
      () => {
        setWeather({
          status: 'error',
          data: null,
          location: null,
          error: 'Allow location access to load local weather.',
        })
      },
    )
  }, [])

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="mt-1 text-xl font-semibold text-slate-950">
            {weather.location?.city ?? 'Your Location'}
          </h2>
          {weather.location && (
            <p className="mt-1 text-sm text-slate-500">
              {weather.location.country ? `${weather.location.country} - ` : ''}
              {weather.location.latitude.toFixed(2)}, {weather.location.longitude.toFixed(2)}
            </p>
          )}
        </div>
      </div>

      {weather.status === 'loading' && (
        <p className="mt-6 text-sm text-slate-600">Loading weather from your location...</p>
      )}

      {weather.status === 'error' && <p className="mt-6 text-sm text-red-600">{weather.error}</p>}

      {weather.status === 'success' && (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-4xl font-semibold text-slate-950">
              {Math.round(weather.data.temperature_2m)} C
            </p>
            <p className="mt-1 text-sm text-slate-600">
              {weatherCodeLabels[weather.data.weather_code] ?? 'Current conditions'}
            </p>
          </div>
          <div className="space-y-2 text-sm text-slate-700">
            <p>Humidity: {weather.data.relative_humidity_2m}%</p>
            <p>Wind: {Math.round(weather.data.wind_speed_10m)} km/h</p>
          </div>
        </div>
      )}
    </section>
  )
}

export default WeatherCard
