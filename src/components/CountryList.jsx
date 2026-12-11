import CountryCard from './CountryCard'

function CountryList({ countries }) {
  if (countries.length === 0) {
    return (
      <div className="empty-state">
        <h3>Nie znaleziono państw</h3>

        <p>
          Zmień wyszukiwaną nazwę lub kontynent.
        </p>
      </div>
    )
  }

  return (
    <div className="country-grid">
      {countries.map((country, index) => (
        <CountryCard
          key={country.cca3 || country.name.common || index}
          country={country}
        />
      ))}
    </div>
  )
}

export default CountryList