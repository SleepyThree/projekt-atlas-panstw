import useCountries from '../hooks/useCountries'
import { useFavorites } from '../context/FavoritesContext'

import CountryList from '../components/CountryList'
import Loading from '../components/Loading'

function Favorites() {

  const {
    countries,
    loading,
    error
  } = useCountries()

  const { favorites } = useFavorites()

  const favoriteCountries = countries.filter(country =>
    favorites.includes(country.cca3)
  )

  return (

    <section className="page-section">

      <p className="eyebrow">
        Twoja kolekcja
      </p>

      <div className="section-heading">

        <div>
          <h1>Ulubione państwa</h1>

          <p className="muted">
            Twoje zapisane państwa.
          </p>
        </div>

        <span className="result-count">
          {favorites.length} zapisanych
        </span>

      </div>

      {loading && <Loading />}

      {error && (
        <div className="error-box">
          {error}
        </div>
      )}

      {!loading && !error && favoriteCountries.length === 0 && (

        <div className="empty-state">

          <div className="empty-icon">♡</div>

          <h3>
            Nie masz jeszcze ulubionych państw
          </h3>

          <p>
            Wróć do atlasu i kliknij serce przy wybranym kraju.
          </p>

        </div>

      )}

      {!loading && !error && favoriteCountries.length > 0 && (

        <CountryList countries={favoriteCountries} />

      )}

    </section>
  )
}

export default Favorites