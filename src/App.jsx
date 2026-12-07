import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import CategoryCard from './components/CategoryCard.jsx'
import ActionCard from './components/ActionCard.jsx'
import Icon from './components/Icon.jsx'
import SearchServicesPage from './pages/SearchServicesPage.jsx'
import ProfessionalRegistrationPage from './pages/ProfessionalRegistrationPage.jsx'
import CategoryResultsPage from './pages/CategoryResultsPage.jsx'

const getRoute = () => window.location.hash.replace(/^#/, '') || '/'

const navigate = (route) => {
  window.location.hash = route
}

function App() {
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    const updateRoute = () => setRoute(getRoute())
    window.addEventListener('hashchange', updateRoute)
    return () => window.removeEventListener('hashchange', updateRoute)
  }, [])

  const categories = [
    { icon: 'paint', title: 'Belleza y cuidado personal' },
    { icon: 'clean', title: 'Hogar y limpieza' },
    { icon: 'wrench', title: 'Reparaciones y mantenimiento' },
    { icon: 'education', title: 'Educación y clases' },
    { icon: 'calendar', title: 'Eventos y celebraciones' },
    { icon: 'special', title: 'Servicios especiales' },
  ]

  const openCategory = ({ title }) => {
    const slug = title
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
    navigate(`/categoria/${slug}`)
  }

  if (route === '/buscar') {
    return <SearchServicesPage onNavigate={navigate} />
  }

  if (route === '/registro') {
    return <ProfessionalRegistrationPage onNavigate={navigate} />
  }

  if (route.startsWith('/categoria/')) {
    const slug = route.split('/categoria/')[1]
    const category = categories.find((item) => {
      const itemSlug = item.title
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
      return itemSlug === slug
    })

    return (
      <CategoryResultsPage
        category={category || categories[0]}
        onNavigate={navigate}
      />
    )
  }

  return (
    <div className="app-shell">
      <Header />
      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="hero-kicker">Soluciones cerca de ti</p>
            <h1 id="hero-title">Encuentra al profesional que necesitas</h1>
            <p className="hero-subtitle">Servicios confiables para tu hogar y tu negocio, cerca de donde estés.</p>
            <SearchBar onSearch={() => navigate('/buscar')} />
          </div>
        </section>

        <section className="categories-section" aria-labelledby="categories-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Explora por categoría</p>
              <h2 id="categories-title">¿Qué necesitas hoy?</h2>
            </div>
            <button type="button" className="view-all">Ver todas <Icon name="arrow" size={17} /></button>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <CategoryCard
                key={category.title}
                {...category}
                onSelect={openCategory}
              />
            ))}
          </div>
        </section>

        <section className="actions-section" aria-label="Accesos principales">
          <ActionCard
            tone="navy"
            icon="search"
            eyebrow="Para quienes buscan"
            title="Necesito contratar un servicio"
            description="Encuentra profesionales, compara opciones y resuelve lo que necesitas."
            action="Buscar profesionales"
            onAction={() => navigate('/buscar')}
          />
          <ActionCard
            tone="champagne"
            icon="heart"
            eyebrow="Para profesionales"
            title="Quiero ofrecer mis servicios"
            description="Haz crecer tu negocio y conecta con más clientes en tu zona."
            action="Publicar un servicio"
            onAction={() => navigate('/registro')}
          />
        </section>
      </main>
    </div>
  )
}

export default App
