import { useState } from 'react'
import Icon from './Icon.jsx'

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('Jamundí')

  const submitSearch = (event) => {
    event.preventDefault()
    onSearch?.({ query, location })
  }

  return (
    <form className="search-bar" onSubmit={submitSearch} role="search">
      <label className="search-field">
        <Icon name="search" size={20} />
        <span className="sr-only">¿Qué servicio necesitas?</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="¿Qué servicio necesitas?" />
      </label>
      <label className="location-field">
        <Icon name="pin" size={20} />
        <span className="sr-only">Ubicación</span>
        <select value={location} onChange={(event) => setLocation(event.target.value)}>
          <option>Cali</option>
          <option>Jamundí</option>
        </select>
      </label>
      <button className="search-button" type="submit">Buscar</button>
    </form>
  )
}

export default SearchBar
