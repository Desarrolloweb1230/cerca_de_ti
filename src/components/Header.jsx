import { useState } from 'react'
import Icon from './Icon.jsx'

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="header">
        <a className="brand" href="#/" aria-label="Cerca de Ti, inicio">
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-pin"></span>
          </span>
          <span>Cerca de Ti</span>
        </a>
        <nav className="header-actions" aria-label="Acciones principales">
          <button className="text-button" type="button">Iniciar sesión</button>
          <button className="outline-button" type="button">Crear cuenta</button>
          <button
            className="icon-button"
            type="button"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-label="Menú de navegación">
          <button className="mobile-menu-btn text-button" type="button">
            Iniciar sesión
          </button>
          <button className="mobile-menu-btn outline-button" type="button">
            Crear cuenta
          </button>
        </div>
      )}
    </>
  )
}

export default Header
