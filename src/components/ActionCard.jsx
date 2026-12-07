import Icon from './Icon.jsx'

const ActionCard = ({ tone, icon, eyebrow, title, description, action, onAction }) => (
  <article className={`action-card ${tone}`}>
    <div className="action-copy">
      <span className="action-icon"><Icon name={icon} size={24} /></span>
      <p className="eyebrow">{eyebrow}</p>
      <h3>{title}</h3>
      <p>{description}</p>
      <button type="button" className="action-link" onClick={onAction}>
        {action}
        <Icon name="arrow" size={18} />
      </button>
    </div>
  </article>
)

export default ActionCard
