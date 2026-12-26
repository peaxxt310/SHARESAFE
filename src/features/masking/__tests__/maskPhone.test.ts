import { describe, it, expect } from 'vitest'
import { maskPhone } from '../maskPhone'

describe('maskPhone', () => {
    it('하이픈이 있는 전화번호를 마스킹한다', () => {
        expect(maskPhone('010-1234-5678')).toBe('010-****-5678')
    })

    it('하이픈이 없는 전화번호를 마스킹한다', () => {
        expect(maskPhone('01012345678')).toBe('010-****-5678')
    })

    it('잘못된 전화번호 형식은 변경하지 않는다', () => {
        expect(maskPhone('12345')).toBe('12345')
    })
})