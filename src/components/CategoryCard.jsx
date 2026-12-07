import Icon from './Icon.jsx'

const CategoryCard = ({ icon, title, onSelect }) => (
  <button className="category-card" type="button" onClick={() => onSelect?.({ icon, title })}>
    <span className="category-icon"><Icon name={icon} size={25} /></span>
    <span>{title}</span>
  </button>
)

export default CategoryCard
