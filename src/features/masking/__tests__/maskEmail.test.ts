import { describe, it, expect } from 'vitest'
import { maskEmail } from '../maskEmail'

describe('maskEmail', () => {
    it('이메일의 첫 글자와 마지막 글자만 남기고 나머지를 마스킹한다', () => {
        expect(maskEmail('user@example.com')).toBe('u**r@example.com')
    })

    it('아이디가 한 글자인 이메일은 전체 마스킹한다', () => {
        expect(maskEmail('a@example.com')).toBe('*@example.com')
    })

    it('잘못된 이메일 형식은 변경하지 않는다', () => {
        expect(maskEmail('invalid-email')).toBe('invalid-email')
    })
})