import { describe, it, expect } from 'vitest'
import { maskRrn } from '../maskRrn'

describe('maskRrn', () => {
    it('주민등록번호 뒷자리 중 첫 번째 숫자만 남기고 마스킹한다', () => {
        expect(maskRrn('900101-1234567')).toBe('900101-1******')
    })

    it('잘못된 주민등록번호 형식은 변경하지 않는다', () => {
        expect(maskRrn('9001011234567')).toBe('9001011234567')
    })
})