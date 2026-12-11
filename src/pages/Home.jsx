import { useMemo, useState } from 'react'

import useCountries from '../hooks/useCountries'
import CountryList from '../components/CountryList'
import Loading from '../components/Loading'

const continents = [
  'Wszystkie',
  'Africa',
  'Antarctica',
  'Asia',
  'Europe',
  'North America',
  'Oceania',
  'South America'
]

const continentNames = {
  Wszystkie: 'Wszystkie kontynenty',
  Africa: 'Afryka',
  Antarctica: 'Antarktyda',
  Asia: 'Azja',
  Europe: 'Europa',
  'North America': 'Ameryka Północna',
  Oceania: 'Oceania',
  'South America': 'Ameryka Południowa'
}

function Home() {
  const {
    countries,
    loading,
    error
  } = useCountries()

  const [search, setSearch] = useState('')
  const [continent, setContinent] = useState('Wszystkie')
  const [sort, setSort] = useState('name')

  const filteredCountries = useMemo(() => {

    let result = countries.filter(country => {

      const matchesName = country.name.common
        .toLowerCase()
        .includes(search.toLowerCase().trim())

      const matchesContinent =
        continent === 'Wszystkie' ||
        country.continents?.includes(continent)

      return matchesName && matchesContinent
    })

    result = [...result].sort((a, b) => {

      if (sort === 'population') {
        return (b.population || 0) - (a.population || 0)
      }

      if (sort === 'area') {
        return (b.area || 0) - (a.area || 0)
      }

      return a.name.common.localeCompare(
        b.name.common,
        'pl'
      )
    })

    return result

  }, [countries, search, continent, sort])

  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Atlas geograficzny</p>
          <h1>Państwa<br /><span>świata</span></h1>
          <p className="hero-description">Dane, granice i miejsca zebrane w jednym katalogu. Wybierz kraj, sprawdź jego położenie i zestaw go z innym.</p>
        </div>
        <div className="hero-stats">
          <div><strong>{countries.length || '—'}</strong><span>rekordów</span></div>
          <div><strong>07</strong><span>kontynentów</span></div>
        </div>
      </section>

      <section className="explore-section">

        <div className="section-heading">

          <div>
            <h2>Katalog państw</h2>
          </div>

          {!loading && (
            <span className="result-count">
              {filteredCountries.length} wyników
            </span>
          )}

        </div>

        <div className="filters-panel">

          <label className="search-field">

            <span>⌕</span>

            <input
              type="search"
              placeholder="Wpisz nazwę państwa..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />

          </label>

          <label className="select-field">

            <span>Kontynent</span>

            <select
              value={continent}
              onChange={event => setContinent(event.target.value)}
            >

              {continents.map(item => (
                <option key={item} value={item}>
                  {continentNames[item]}
                </option>
              ))}

            </select>

          </label>

          <label className="select-field">

            <span>Sortowanie</span>

            <select
              value={sort}
              onChange={event => setSort(event.target.value)}
            >

              <option value="name">Nazwa A–Z</option>

              <option value="population">
                Populacja: od największej
              </option>

              <option value="area">
                Powierzchnia: od największej
              </option>

            </select>

          </label>

        </div>

        {loading && <Loading />}

        {error && (
          <div className="error-box">
            {error}
          </div>
        )}

        {!loading && !error && (
          <CountryList countries={filteredCountries} />
        )}

      </section>
    </>
  )
}

export default Home