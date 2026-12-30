import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchMovieCatalogue } from './movieData'
import { fetchSeriesCatalogue } from './seriesData'

afterEach(() => vi.unstubAllGlobals())

describe('catalogue services', () => {
  it('reports failed HTTP responses', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))
    await expect(fetchMovieCatalogue()).rejects.toThrow('could not load')
    await expect(fetchSeriesCatalogue()).rejects.toThrow('could not load')
  })

  it('rejects non-array catalogue data', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({}) }))
    await expect(fetchMovieCatalogue()).rejects.toThrow('unexpected format')
    await expect(fetchSeriesCatalogue()).rejects.toThrow('unexpected format')
  })
})
