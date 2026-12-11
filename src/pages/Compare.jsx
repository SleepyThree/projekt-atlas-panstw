import { useMemo, useState } from 'react'

import useCountries from '../hooks/useCountries'

import {
  formatNumber,
  getCurrencies,
  getLanguages
} from '../data/countries'

import Loading from '../components/Loading'

function Compare() {

  const {
    countries,
    loading,
    error
  } = useCountries()

  const [firstCode, setFirstCode] = useState('POL')
  const [secondCode, setSecondCode] = useState('DEU')

  const firstCountry = useMemo(() => {

    return countries.find(country =>
      country.cca3 === firstCode
    )

  }, [countries, firstCode])

  const secondCountry = useMemo(() => {

    return countries.find(country =>
      country.cca3 === secondCode
    )

  }, [countries, secondCode])

  function renderValue(country, field) {

    if (!country) {
      return '—'
    }

    if (field === 'capital') {
      return country.capital?.join(', ') || 'Brak danych'
    }

    if (field === 'population') {
      return formatNumber(country.population)
    }

    if (field === 'area') {
      return `${formatNumber(country.area)} km²`
    }

    if (field === 'languages') {
      return getLanguages(country)
    }

    if (field === 'currencies') {
      return getCurrencies(country)
    }

    return 'Brak danych'
  }

  const rows = [
    { label: 'Stolica', field: 'capital' },
    { label: 'Populacja', field: 'population' },
    { label: 'Powierzchnia', field: 'area' },
    { label: 'Języki', field: 'languages' },
    { label: 'Waluta', field: 'currencies' }
  ]

  if (loading) {
    return <Loading />
  }

  return (

    <section className="page-section">

      <p className="eyebrow">
        Zestawienie danych
      </p>

      <h1>Porównaj państwa</h1>

      <p className="muted">
        Wybierz dwa państwa i sprawdź różnice.
      </p>

      {error && (
        <div className="error-box">{error}</div>
      )}

      <div className="compare-selectors">

        <label className="select-field">

          <span>Pierwsze państwo</span>

          <select
            value={firstCode}
            onChange={event => setFirstCode(event.target.value)}
          >

            {countries.map(country => (
              <option
                key={country.cca3}
                value={country.cca3}
              >
                {country.name.common}
              </option>
            ))}

          </select>

        </label>

        <div className="versus">VS</div>

        <label className="select-field">

          <span>Drugie państwo</span>

          <select
            value={secondCode}
            onChange={event => setSecondCode(event.target.value)}
          >

            {countries.map(country => (
              <option
                key={country.cca3}
                value={country.cca3}
              >
                {country.name.common}
              </option>
            ))}

          </select>

        </label>

      </div>

      {firstCode === secondCode && (
        <p className="error-box">
          Wybierz dwa różne państwa.
        </p>
      )}

      <div className="comparison-table-wrap">

        <table className="comparison-table">

          <thead>
            <tr>
              <th>Informacja</th>
              <th>{firstCountry?.name.common}</th>
              <th>{secondCountry?.name.common}</th>
            </tr>
          </thead>

          <tbody>

            {rows.map(row => (

              <tr key={row.field}>

                <th>{row.label}</th>

                <td>
                  {renderValue(firstCountry, row.field)}
                </td>

                <td>
                  {renderValue(secondCountry, row.field)}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </section>
  )
}

export default Compare