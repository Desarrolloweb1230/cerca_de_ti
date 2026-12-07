import PageHeader from '../components/PageHeader.jsx'
import SearchBar from '../components/SearchBar.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { mockServices } from '../data/mockServices.js'

const SearchServicesPage = ({ onNavigate }) => (
  <div className="secondary-page">
    <PageHeader
      eyebrow="Encontrar ayuda"
      title="Buscar servicios"
      onNavigate={onNavigate}
    />
    <main className="page-content">
      <section className="page-search" aria-label="Buscar profesionales">
        <SearchBar />
      </section>
      <section className="results-section" aria-labelledby="results-title">
        <div className="results-heading">
          <div>
            <p className="section-kicker">Profesionales disponibles</p>
            <h2 id="results-title">Servicios cerca de ti</h2>
          </div>
          <span>{mockServices.length} resultados de ejemplo</span>
        </div>
        <div className="results-grid">
          {mockServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>
    </main>
  </div>
)

export default SearchServicesPage
