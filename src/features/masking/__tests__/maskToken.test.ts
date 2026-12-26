import { describe, it, expect } from 'vitest'
import { maskToken } from '../maskToken'

describe('maskToken', () => {
    it('토큰을 고정된 마스킹 문자열로 변경한다', () => {
        expect(maskToken('sk_test_abcdefghijklmnop')).toBe('[REDACTED_TOKEN]')
    })

    it('입력값의 길이와 관계없이 마스킹 문자열을 반환한다', () => {
        expect(maskToken('short')).toBe('[REDACTED_TOKEN]')
    })
})