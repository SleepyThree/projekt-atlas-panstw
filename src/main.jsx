import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'

import Layout from './components/Layout'
import ErrorElement from './components/ErrorElement'
import { FavoritesProvider } from './context/FavoritesContext'

import Home from './pages/Home'
import CountryDetails from './pages/CountryDetails'
import Favorites from './pages/Favorites'
import Compare from './pages/Compare'
import ReportError from './pages/ReportError'

import './index.css'
import './App.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorElement />,
    children: [
      { index: true, element: <Home /> },
      { path: 'panstwo/:countryCode', element: <CountryDetails /> },
      { path: 'ulubione', element: <Favorites /> },
      { path: 'porownaj', element: <Compare /> },
      { path: 'zglos-blad', element: <ReportError /> }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FavoritesProvider>
      <RouterProvider router={router} />
    </FavoritesProvider>
  </StrictMode>
)
