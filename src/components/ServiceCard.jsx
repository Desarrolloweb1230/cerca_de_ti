const ServiceCard = ({ service }) => (
  <article className="service-card">
    <div className="service-avatar" aria-hidden="true">
      {service.name.charAt(0)}
    </div>
    <div className="service-card-content">
      <div className="service-card-heading">
        <div>
          <h2>{service.name}</h2>
          <p className="service-profession">{service.profession}</p>
        </div>
        <span className="service-rating" aria-label={`${service.rating} estrellas`}>
          ★ {service.rating}
        </span>
      </div>
      <p className="service-description">{service.description}</p>
      <div className="service-card-footer">
        <span>{service.location}</span>
        <span>{service.reviews} reseñas</span>
        <button type="button">Ver perfil</button>
      </div>
    </div>
  </article>
)

export default ServiceCard
