
import { describe, it, expect } from 'vitest'
import { detectRrns } from '../rrnDetector'
import type { ParserLocation } from '../../../parser/parserTypes'

describe('detectRrns', () => {
    it('주민등록번호 형식을 탐지한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: '주민등록번호: 900101-1234567',
            },
        ]

        const results = detectRrns(locations)

        expect(results).toHaveLength(1)
        expect(results[0]).toMatchObject({
            type: 'rrn',
            value: '900101-1234567',
            preview: '900101-1******',
            riskLevel: 'high',
        })
    })

    it('하이픈이 없는 번호는 탐지하지 않는다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: '9001011234567',
            },
        ]

        expect(detectRrns(locations)).toHaveLength(0)
    })

    it('주민등록번호 형식이 아니면 빈 배열을 반환한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: '일반 숫자: 123456-9234567',
            },
        ]

        expect(detectRrns(locations)).toHaveLength(0)
    })

    it('하나의 문자열에 여러 번호가 있으면 모두 탐지한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: '900101-1234567, 950505-2345678',
            },
        ]

        expect(detectRrns(locations)).toHaveLength(2)
    })

    it('탐지 결과에 원본 위치 정보를 보존한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'csv',
                row: 2,
                dataRowIndex: 0,
                column: 3,
                header: 'rrn',
                value: '900101-1234567',
            },
        ]

        const results = detectRrns(locations)

        expect(results[0].location).toEqual(locations[0])
    })
})
