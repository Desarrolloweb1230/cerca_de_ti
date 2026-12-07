/**
 * Elimina tildes y convierte a minúsculas para comparaciones normalizadas.
 * Ejemplo: "Educación" → "educacion"
 */
export const removeAccents = (str) =>
  str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

/**
 * Convierte un texto a slug URL-friendly.
 * Ejemplo: "Belleza y cuidado personal" → "belleza-y-cuidado-personal"
 */
export const toSlug = (str) =>
  removeAccents(str)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
