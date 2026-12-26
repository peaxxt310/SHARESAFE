import { describe, it, expect } from 'vitest'
import { maskEmail } from '../maskEmail'

describe('maskEmail', () => {
    it('이메일의 첫 글자만 남기고 나머지 아이디를 마스킹한다', () => {
        expect(maskEmail('user@example.com')).toBe('u@example.com')
    })

    it('아이디가 한 글자인 이메일은 그대로 유지한다', () => {
        expect(maskEmail('a@example.com')).toBe('a@example.com')
    })

    it('잘못된 이메일 형식은 변경하지 않는다', () => {
        expect(maskEmail('invalid-email')).toBe('invalid-email')
    })
})