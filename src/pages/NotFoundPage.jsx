import PageHeader from '../components/PageHeader.jsx'
import Icon from '../components/Icon.jsx'

const NotFoundPage = ({ onNavigate }) => (
  <div className="secondary-page">
    <PageHeader eyebrow="Error 404" title="Página no encontrada" onNavigate={onNavigate} />
    <main className="page-content not-found-content" aria-labelledby="not-found-heading">
      <div className="not-found-body">
        <p id="not-found-heading">La dirección que buscas no existe o fue movida a otro lugar.</p>
        <button type="button" className="not-found-action" onClick={() => onNavigate('/')}>
          Ir al inicio
          <Icon name="arrow" size={18} />
        </button>
      </div>
    </main>
  </div>
)

export default NotFoundPage
