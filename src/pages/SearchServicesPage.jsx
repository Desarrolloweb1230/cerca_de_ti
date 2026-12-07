import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import SearchBar from '../components/SearchBar.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { mockServices } from '../data/mockServices.js'
import { removeAccents } from '../utils/text.js'

const filterServices = (services, query) => {
  const q = removeAccents(query.trim())
  if (!q) return services
  return services.filter(({ name, profession, description, category }) =>
    removeAccents(name).includes(q) ||
    removeAccents(profession).includes(q) ||
    removeAccents(description).includes(q) ||
    removeAccents(category.replace(/-/g, ' ')).includes(q)
  )
}

const SearchServicesPage = ({ onNavigate }) => {
  const [query, setQuery] = useState('')
  const [searchKey, setSearchKey] = useState(0)

  const results = filterServices(mockServices, query)

  const handleSearch = ({ query: q }) => setQuery(q)

  const handleClear = () => {
    setQuery('')
    setSearchKey((k) => k + 1)
  }

  return (
    <div className="secondary-page">
      <PageHeader eyebrow="Encontrar ayuda" title="Buscar servicios" onNavigate={onNavigate} />
      <main className="page-content">
        <section className="page-search" aria-label="Buscar profesionales">
          <SearchBar key={searchKey} onSearch={handleSearch} />
        </section>
        <section className="results-section" aria-labelledby="results-title">
          <div className="results-heading">
            <div>
              <p className="section-kicker">Profesionales disponibles</p>
              <h2 id="results-title">Servicios cerca de ti</h2>
            </div>
            <div className="results-meta">
              <span>
                {results.length} {results.length === 1 ? 'resultado' : 'resultados'}
                {query ? ` para "${query}"` : ' de ejemplo'}
              </span>
              {query && (
                <button type="button" className="clear-search" onClick={handleClear}>
                  Limpiar
                </button>
              )}
            </div>
          </div>

          {results.length === 0 ? (
            <div className="empty-results" role="status" aria-live="polite">
              <p>No se encontraron servicios para <strong>"{query}"</strong>.</p>
              <p>
                Intenta con otras palabras o{' '}
                <button type="button" className="empty-results-link" onClick={handleClear}>
                  ver todos los servicios
                </button>.
              </p>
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

export default SearchServicesPage
