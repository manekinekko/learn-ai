import { describe, expect, it } from 'vitest'
import { canonicalPath, pathFromLegacyHash } from './routes'

describe('routes', () => {
  it('canonicalises paths, math aliases and trailing slashes', () => {
    expect(canonicalPath('/')).toBe('/')
    expect(canonicalPath('/play/')).toBe('/play')
    expect(canonicalPath('/basics')).toBeNull()
    expect(canonicalPath('/nope')).toBeNull()
    expect(canonicalPath('/math/cross-entropy')).toBe('/math/crossEntropy')
    expect(canonicalPath('/math/unknown')).toBe('/math')
  })

  it('maps legacy hash links to paths', () => {
    expect(pathFromLegacyHash('#basics')).toBe('/')
    expect(pathFromLegacyHash('#code')).toBe('/code')
    expect(pathFromLegacyHash('#math/SOFTMAX')).toBe('/math/softmax')
    expect(pathFromLegacyHash('#main')).toBeNull()
    expect(pathFromLegacyHash('')).toBeNull()
  })
})
