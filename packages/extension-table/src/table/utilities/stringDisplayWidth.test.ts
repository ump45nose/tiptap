import { describe, expect, it } from 'vite-plus/test'

import { stringDisplayWidth } from './stringDisplayWidth.js'

describe('stringDisplayWidth', () => {
  it('counts ASCII as one column per character', () => {
    expect(stringDisplayWidth('hello')).toBe(5)
    expect(stringDisplayWidth('')).toBe(0)
  })

  it('counts CJK and fullwidth characters as two columns', () => {
    expect(stringDisplayWidth('方式')).toBe(4)
    expect(stringDisplayWidth('宿主机 RDP')).toBe(10)
    expect(stringDisplayWidth('：')).toBe(2)
    expect(stringDisplayWidth('Ａ')).toBe(2)
  })

  it('counts astral wide characters once per code point', () => {
    expect(stringDisplayWidth('𠀀')).toBe(2)
    expect(stringDisplayWidth('😀')).toBe(2)
  })

  it('ignores combining marks and zero-width characters', () => {
    expect(stringDisplayWidth('e\u0301')).toBe(1)
    expect(stringDisplayWidth('a\u200bb')).toBe(2)
    expect(stringDisplayWidth('\ufe0f')).toBe(0)
  })

  it('keeps halfwidth katakana at one column', () => {
    expect(stringDisplayWidth('ｶﾀｶﾅ')).toBe(4)
  })
})
