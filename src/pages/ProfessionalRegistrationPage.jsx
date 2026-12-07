import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'

const ProfessionalRegistrationPage = ({ onNavigate }) => {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="secondary-page">
      <PageHeader
        eyebrow="Únete a Cerca de Ti"
        title="Registro de profesionales"
        onNavigate={onNavigate}
      />
      <main className="page-content registration-layout">
        <section className="registration-intro">
          <p className="section-kicker">Haz crecer tu negocio</p>
          <h2>Presenta tus servicios a nuevos clientes</h2>
          <p>Completa tus datos para crear el perfil inicial de tu negocio o actividad profesional.</p>
        </section>

        {submitted ? (
          <section className="success-message" role="status">
            <span aria-hidden="true">✓</span>
            <h2>Registro listo</h2>
            <p>Los datos quedaron preparados para una próxima integración.</p>
            <button type="button" onClick={() => setSubmitted(false)}>Editar información</button>
          </section>
        ) : (
          <form className="registration-form" onSubmit={handleSubmit}>
            <label>
              Nombre completo
              <input name="name" type="text" placeholder="Ej. Carolina Pérez" required />
            </label>
            <label>
              Servicio que ofrece
              <input name="profession" type="text" placeholder="Ej. Decoradora de interiores" required />
            </label>
            <label>
              Categoría
              <select name="category" required defaultValue="">
                <option value="" disabled>Selecciona una categoría</option>
                <option>Belleza y cuidado personal</option>
                <option>Hogar y limpieza</option>
                <option>Reparaciones y mantenimiento</option>
                <option>Educación y clases</option>
                <option>Eventos y celebraciones</option>
                <option>Servicios especiales</option>
              </select>
            </label>
            <label>
              Ciudad
              <select name="location" defaultValue="Jamundí">
                <option>Cali</option>
                <option>Jamundí</option>
              </select>
            </label>
            <label className="full-field">
              Describe tu servicio
              <textarea name="description" rows="4" placeholder="Cuéntales a los clientes qué puedes hacer por ellos." />
            </label>
            <button className="submit-registration" type="submit">Guardar registro</button>
          </form>
        )}
      </main>
    </div>
  )
}

export default ProfessionalRegistrationPage
