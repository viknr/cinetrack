import { describe, expect, it, vi } from 'vitest'
import { getCollectionStorageKey } from '../stores/movieStore'
import { makeMovie } from '../test/fixtures'
import { readUserCollection } from './collectionStorage'

describe('readUserCollection', () => {
  it('keeps a valid account collection when legacy data is malformed', () => {
    const key = getCollectionStorageKey('sam')
    const movies = [makeMovie()]
    localStorage.setItem(key, JSON.stringify(movies))
    localStorage.setItem('cinetrack-movies', '{broken')

    expect(readUserCollection('sam')).toEqual(movies)
    expect(localStorage.getItem(key)).toBe(JSON.stringify(movies))
    expect(localStorage.getItem('cinetrack-movies')).toBe('{broken')
  })

  it('leaves malformed account data untouched', () => {
    const key = getCollectionStorageKey('sam')
    localStorage.setItem(key, '{broken')
    expect(readUserCollection('sam')).toEqual([])
    expect(localStorage.getItem(key)).toBe('{broken')
  })

  it('copies legacy data before removing it', () => {
    const movies = [makeMovie()]
    localStorage.setItem('cinetrack-movies', JSON.stringify(movies))
    expect(readUserCollection('sam')).toEqual(movies)
    expect(localStorage.getItem(getCollectionStorageKey('sam'))).toBe(JSON.stringify(movies))
    expect(localStorage.getItem('cinetrack-movies')).toBeNull()
  })

  it('keeps legacy data if saving the copy fails', () => {
    const stored = JSON.stringify([makeMovie()])
    localStorage.setItem('cinetrack-movies', stored)
    const save = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Storage full') })
    try {
      expect(readUserCollection('sam')).toEqual([])
      expect(localStorage.getItem('cinetrack-movies')).toBe(stored)
    } finally {
      save.mockRestore()
    }
  })
})
