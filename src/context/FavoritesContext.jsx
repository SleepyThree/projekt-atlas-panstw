import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react'

const FavoritesContext = createContext(null)

const STORAGE_KEY = 'atlas-ulubione-panstwa'

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)

      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(favorites)
    )
  }, [favorites])

  function toggleFavorite(countryCode) {
    setFavorites(currentFavorites => {
      if (currentFavorites.includes(countryCode)) {
        return currentFavorites.filter(
          code => code !== countryCode
        )
      }

      return [...currentFavorites, countryCode]
    })
  }

  function isFavorite(countryCode) {
    return favorites.includes(countryCode)
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)

  if (!context) {
    throw new Error(
      'useFavorites musi być użyty wewnątrz FavoritesProvider.'
    )
  }

  return context
}