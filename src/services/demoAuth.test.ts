import { describe, expect, it } from 'vitest'
import { clearDemoSession, readDemoSession, registerAccount, signInWithCredentials } from './demoAuth'

describe('demo authentication', () => {
  it('restores a session and clears it on sign-out', async () => {
    const result = await registerAccount('Sam', 'sam@example.test', 'FilmNight2026')
    expect(result.session).toBeDefined()
    expect(readDemoSession()).toEqual(result.session)
    clearDemoSession()
    expect(readDemoSession()).toBeNull()
    expect(await signInWithCredentials('sam@example.test', 'wrong')).toBeNull()
    expect(await signInWithCredentials('SAM@example.test', 'FilmNight2026')).toMatchObject({ userId: 'sam@example.test' })
  })

  it('rejects duplicate accounts', async () => {
    await registerAccount('Sam', 'sam@example.test', 'FilmNight2026')
    expect((await registerAccount('Other', 'sam@example.test', 'FilmNight2026')).error).toBeTruthy()
  })
})
