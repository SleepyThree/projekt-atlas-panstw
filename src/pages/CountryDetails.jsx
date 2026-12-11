import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'

import {
  getCountryByCode,
  getCurrencies,
  getLanguages,
  formatNumber
} from '../data/countries'

import { useFavorites } from '../context/FavoritesContext'
import Loading from '../components/Loading'

function CountryDetails() {

  const { countryCode } = useParams()

  const [country, setCountry] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const {
    isFavorite,
    toggleFavorite
  } = useFavorites()

  useEffect(() => {

    let isActive = true

    async function loadCountry() {

      try {

        setLoading(true)
        setError('')

        const data = await getCountryByCode(countryCode)

        if (isActive) {
          setCountry(data)
        }

      } catch (err) {

        if (isActive) {
          setError(err.message)
        }

      } finally {

        if (isActive) {
          setLoading(false)
        }

      }
    }

    loadCountry()

    return () => {
      isActive = false
    }

  }, [countryCode])

  if (loading) {
    return <Loading />
  }

  if (error || !country) {
    return (
      <div className="message-page">

        <h1>Nie znaleziono państwa</h1>

        <p>{error || 'Sprawdź adres strony.'}</p>

        <Link to="/">
          Wróć do atlasu
        </Link>

      </div>
    )
  }

  const favorite = isFavorite(country.cca3)

  return (

    <section className="details-page">

      <Link to="/" className="back-link">
        ← Wróć do wszystkich państw
      </Link>

      <div className="details-heading">

        <div>
          <p className="eyebrow">
            {country.region}
          </p>

          <h1>{country.name.common}</h1>

          <p className="official-name">
            {country.name.official}
          </p>
        </div>

        <button
          className="button button-secondary"
          onClick={() => toggleFavorite(country.cca3)}
        >
          {favorite ? '♥ W ulubionych' : '♡ Dodaj do ulubionych'}
        </button>

      </div>

      <div className="details-layout">

        <div className="details-flag">

          <img
            src={country.flags?.svg || country.flags?.png}
            alt={`Flaga państwa ${country.name.common}`}
          />

        </div>

        <div className="details-info">

          <div className="info-card">
            <span>Stolica</span>
            <strong>
              {country.capital?.join(', ') || 'Brak danych'}
            </strong>
          </div>

          <div className="info-card">
            <span>Populacja</span>
            <strong>
              {formatNumber(country.population)}
            </strong>
          </div>

          <div className="info-card">
            <span>Powierzchnia</span>
            <strong>
              {formatNumber(country.area)} km²
            </strong>
          </div>

          <div className="info-card">
            <span>Języki</span>
            <strong>
              {getLanguages(country)}
            </strong>
          </div>

          <div className="info-card">
            <span>Waluty</span>
            <strong>
              {getCurrencies(country)}
            </strong>
          </div>

          <div className="info-card">
            <span>Kontynent</span>
            <strong>
              {country.continents?.join(', ')}
            </strong>
          </div>

        </div>

      </div>

    </section>
  )
}

export default CountryDetails