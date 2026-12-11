import { NavLink } from 'react-router'

function Navigation() {
  return (
    <header className="topbar">
      <div className="nav-inner">

        <NavLink to="/" className="brand">
          Atlas Świata
        </NavLink>

        <nav className="navigation">
          <NavLink to="/" end>
            Państwa
          </NavLink>

          <NavLink to="/ulubione">
            Ulubione
          </NavLink>

          <NavLink to="/porownaj">
            Porównaj
          </NavLink>

          <NavLink to="/zglos-blad">
            Zgłoś problem
          </NavLink>
        </nav>

      </div>
    </header>
  )
}

export default Navigation