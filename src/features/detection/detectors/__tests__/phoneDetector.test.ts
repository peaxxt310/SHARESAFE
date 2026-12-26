
import { describe, it, expect } from 'vitest'
import { detectPhones } from '../phoneDetector'
import type { ParserLocation } from '../../../parser/parserTypes'

describe('detectPhones', () => {
    it('하이픈이 있는 전화번호를 탐지한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: '연락처: 010-1234-5678',
            },
        ]

        const results = detectPhones(locations)

        expect(results).toHaveLength(1)
        expect(results[0]).toMatchObject({
            type: 'phone',
            value: '010-1234-5678',
            preview: '010-****-5678',
            riskLevel: 'medium',
        })
    })

    it('하이픈이 없는 전화번호를 탐지한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: '01012345678',
            },
        ]

        const results = detectPhones(locations)

        expect(results).toHaveLength(1)
        expect(results[0].value).toBe('01012345678')
    })

    it('전화번호가 없으면 빈 배열을 반환한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: '전화번호가 없습니다.',
            },
        ]

        expect(detectPhones(locations)).toHaveLength(0)
    })

    it('하나의 문자열에 여러 전화번호가 있으면 모두 탐지한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: '010-1234-5678, 010-9876-5432',
            },
        ]

        const results = detectPhones(locations)

        expect(results).toHaveLength(2)
    })

    it('탐지 결과에 원본 위치 정보를 보존한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'csv',
                row: 2,
                dataRowIndex: 0,
                column: 3,
                header: 'phone',
                value: '010-1234-5678',
            },
        ]

        const results = detectPhones(locations)

        expect(results[0].location).toEqual(locations[0])
    })
})
