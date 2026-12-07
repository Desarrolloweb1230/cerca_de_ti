import PageHeader from '../components/PageHeader.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { mockServices } from '../data/mockServices.js'

const categorySlugMap = {
  'belleza-y-cuidado-personal': 'belleza-y-cuidado-personal',
  'hogar-y-limpieza': 'hogar-y-limpieza',
  'reparaciones-y-mantenimiento': 'reparaciones-y-mantenimiento',
  'educacion-y-clases': 'educacion-y-clases',
  'eventos-y-celebraciones': 'eventos-y-celebraciones',
  'servicios-especiales': 'servicios-especiales',
}

const getCategorySlug = (title) => title
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/(^-|-$)/g, '')

const CategoryResultsPage = ({ category, onNavigate }) => {
  const slug = categorySlugMap[getCategorySlug(category.title)] || getCategorySlug(category.title)
  const results = mockServices.filter((service) => service.category === slug)

  return (
    <div className="secondary-page">
      <PageHeader
        eyebrow="Resultados por categoría"
        title={category.title}
        onNavigate={onNavigate}
      />
      <main className="page-content">
        <section className="results-section" aria-labelledby="category-results-title">
          <div className="results-heading">
            <div>
              <p className="section-kicker">Profesionales disponibles</p>
              <h2 id="category-results-title">Opciones cercanas</h2>
            </div>
            <span>{results.length} servicio de ejemplo</span>
          </div>
          <div className="results-grid">
            {results.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default CategoryResultsPage
