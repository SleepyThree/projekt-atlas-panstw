export default async function handler(req, res) {
  try {
    const apiKey = process.env.REST_COUNTRIES_API_KEY

    if (!apiKey) {
      return res.status(500).json({
        errors: [{ message: 'Brak klucza REST Countries API.' }]
      })
    }

    const query = req.url.includes('?')
      ? req.url.slice(req.url.indexOf('?'))
      : ''

    const response = await fetch(
      `https://api.restcountries.com/countries/v5${query}`,
      {
        headers: {
          Authorization: `Bearer ${apiKey}`
        }
      }
    )

    const data = await response.json()
    return res.status(response.status).json(data)
  } catch {
    return res.status(500).json({
      errors: [{ message: 'Nie udało się połączyć z REST Countries API.' }]
    })
  }
}
