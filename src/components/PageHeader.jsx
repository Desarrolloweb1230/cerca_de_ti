import Icon from './Icon.jsx'

const PageHeader = ({ eyebrow, title, onNavigate }) => (
  <header className="page-header">
    <div className="page-header-inner">
      <button className="back-button" type="button" onClick={() => onNavigate('/')}>
        <Icon name="arrow" size={18} />
        Volver al inicio
      </button>
      <div>
        {eyebrow && <p className="page-eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
      </div>
    </div>
  </header>
)

export default PageHeader
