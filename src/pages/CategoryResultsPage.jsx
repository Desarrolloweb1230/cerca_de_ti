import PageHeader from '../components/PageHeader.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { mockServices } from '../data/mockServices.js'
import { toSlug } from '../utils/text.js'

const CategoryResultsPage = ({ category, onNavigate }) => {
  const slug = toSlug(category.title)
  const results = mockServices.filter((service) => service.category === slug)

  return (
    <div className="secondary-page">
      <PageHeader eyebrow="Resultados por categoría" title={category.title} onNavigate={onNavigate} />
      <main className="page-content">
        <section className="results-section" aria-labelledby="category-results-title">
          <div className="results-heading">
            <div>
              <p className="section-kicker">Profesionales disponibles</p>
              <h2 id="category-results-title">Opciones cercanas</h2>
            </div>
            <span>{results.length} {results.length === 1 ? 'resultado' : 'resultados'} de ejemplo</span>
          </div>
          {results.length === 0 ? (
            <div className="empty-results" role="status">
              <p>Aún no hay servicios registrados en esta categoría.</p>
            </div>
          ) : (
            <div className="results-grid">
              {results.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default CategoryResultsPage
