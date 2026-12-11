import { Outlet } from 'react-router'
import Navigation from './Navigation'

function Layout() {
  return (
    <div className="app-shell">
      <Navigation />

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <p>Interaktywny atlas państw świata</p>
        <span>Dane: REST Countries API</span>
      </footer>
    </div>
  )
}

export default Layout