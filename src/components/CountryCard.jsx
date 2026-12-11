import { Link } from 'react-router'
import { useFavorites } from '../context/FavoritesContext'
import { formatNumber } from '../data/countries'

function CountryCard({ country }) {
  const {
    isFavorite,
    toggleFavorite
  } = useFavorites()

  const favorite = isFavorite(country.cca3)

  return (
    <article className="country-card">

      <button
        className={`favorite-button ${favorite ? 'is-favorite' : ''}`}
        onClick={() => toggleFavorite(country.cca3)}
      >
        {favorite ? '♥' : '♡'}
      </button>

      <Link
        to={`/panstwo/${country.cca3}`}
        className="country-card-link"
      >

        <div className="flag-wrap">
  { (country.flags?.svg || country.flags?.png) ? (
    <img
      src={country.flags.svg || country.flags.png}
      alt={`Flaga: ${country.name.common}`}
    />
  ) : (
    <div className="flag-placeholder">
      Brak flagi
    </div>
  )}
</div>

        <div className="country-card-body">

          <p className="country-region">
            {country.region}
          </p>

          <h3>{country.name.common}</h3>

          <p>
            <span>Stolica</span>
            {country.capital?.[0] || 'Brak danych'}
          </p>

          <p>
            <span>Populacja</span>
            {formatNumber(country.population)}
          </p>

        </div>

      </Link>
    </article>
  )
}

export default CountryCard