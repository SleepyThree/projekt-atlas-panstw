import { useEffect, useState } from 'react'
import { getAllCountries } from '../data/countries'

function useCountries() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isActive = true

    async function loadCountries() {
      try {
        setLoading(true)
        setError('')

        const data = await getAllCountries()

        if (isActive) {
          setCountries(data)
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

    loadCountries()

    return () => {
      isActive = false
    }
  }, [])

  return {
    countries,
    loading,
    error
  }
}

export default useCountries