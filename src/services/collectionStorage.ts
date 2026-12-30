import type { Movie } from '../types/movie'
import { getCollectionStorageKey } from '../stores/movieStore'

function parseCollection(stored: string): Movie[] | null {
  try {
    const parsed: unknown = JSON.parse(stored)
    if (Array.isArray(parsed) && parsed.every((item) =>
      item && typeof item.id === 'number' && typeof item.title === 'string'
    )) return parsed as Movie[]
  } catch {
    // Leave unreadable data in storage so it can be recovered later.
  }
  return null
}

export function readUserCollection(signedInUserId: string): Movie[] {
  const userCollectionKey = getCollectionStorageKey(signedInUserId)
  try {
    const stored = window.localStorage.getItem(userCollectionKey)
    if (stored !== null) return parseCollection(stored) ?? []

    const legacy = window.localStorage.getItem('cinetrack-movies')
    if (legacy === null) return []
    const movies = parseCollection(legacy)
    if (!movies) return []

    // Remove the old key only after the account copy has been saved.
    window.localStorage.setItem(userCollectionKey, JSON.stringify(movies))
    window.localStorage.removeItem('cinetrack-movies')
    return movies
  } catch {
    return []
  }
}
