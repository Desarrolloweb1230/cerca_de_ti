import Icon from './Icon.jsx'

const Header = () => (
  <header className="header">
    <a className="brand" href="/" aria-label="Cerca de Ti, inicio">
      <span className="brand-mark" aria-hidden="true">
        <span className="brand-pin"></span>
      </span>
      <span>Cerca de Ti</span>
    </a>
    <nav className="header-actions" aria-label="Acciones principales">
      <button className="text-button" type="button">Iniciar sesión</button>
      <button className="outline-button" type="button">Crear cuenta</button>
      <button className="icon-button" type="button" aria-label="Abrir menú"><Icon name="menu" /></button>
    </nav>
  </header>
)

export default Header
