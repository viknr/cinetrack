import type { Movie } from '../types/movie'
import { getCollectionStorageKey } from '../stores/movieStore'

export function readUserCollection(signedInUserId: string): Movie[] {
  const userCollectionKey = getCollectionStorageKey(signedInUserId)
  let savedMovies: Movie[] | null = null
  try {
    const userCollection = window.localStorage.getItem(userCollectionKey)
    if (userCollection) {
      const parsed: unknown = JSON.parse(userCollection)
      if (Array.isArray(parsed) && parsed.every((item) => item && typeof item.id === 'number' && typeof item.title === 'string')) savedMovies = parsed as Movie[]
    }

    const legacyCollection = window.localStorage.getItem('cinetrack-movies')
    if (legacyCollection) {
      if (!savedMovies) {
        const parsed: unknown = JSON.parse(legacyCollection)
        if (Array.isArray(parsed) && parsed.every((item) => item && typeof item.id === 'number' && typeof item.title === 'string')) {
          savedMovies = parsed as Movie[]
          window.localStorage.setItem(userCollectionKey, JSON.stringify(savedMovies))
        }
      }
      window.localStorage.removeItem('cinetrack-movies')
    }
  } catch {
    window.localStorage.removeItem(userCollectionKey)
  }
  return savedMovies ?? []
}
