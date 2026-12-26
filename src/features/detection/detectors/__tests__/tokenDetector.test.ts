
import { describe, it, expect } from 'vitest'
import { detectTokens } from '../tokenDetector'
import type { ParserLocation } from '../../../parser/parserTypes'

describe('detectTokens', () => {
    it('알려진 접두어가 포함된 토큰을 탐지한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: 'API Key: sk_test_abcdefghijklmnopqrstuvwxyz',
            },
        ]

        const results = detectTokens(locations)

        expect(results).toHaveLength(1)
        expect(results[0]).toMatchObject({
            type: 'token',
            preview: '[REDACTED_TOKEN]',
            riskLevel: 'high',
        })
    })

    it('긴 무작위 문자열을 탐지한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: 'abcdefghijklmnopqrstuvwxyz123456',
            },
        ]

        expect(detectTokens(locations)).toHaveLength(1)
    })

    it('토큰 패턴이 없으면 빈 배열을 반환한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: '일반적인 문장입니다.',
            },
        ]

        expect(detectTokens(locations)).toHaveLength(0)
    })

    it('동일 문자열이 두 규칙에 일치해도 중복 탐지하지 않는다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: 'sk_test_abcdefghijklmnopqrstuvwxyz',
            },
        ]

        const results = detectTokens(locations)

        expect(results).toHaveLength(1)
    })

    it('탐지 결과에 원본 위치 정보를 보존한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'csv',
                row: 2,
                dataRowIndex: 0,
                column: 3,
                header: 'api_key',
                value: 'sk_test_abcdefghijklmnopqrstuvwxyz',
            },
        ]

        const results = detectTokens(locations)

        expect(results[0].location).toEqual(locations[0])
    })
})
