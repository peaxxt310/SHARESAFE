import { describe, it, expect } from 'vitest'
import { detectEmails } from '../emailDetector'
import type { ParserLocation } from '../../../parser/parserTypes'

describe('detectEmails', () => {
    it('이메일 주소를 탐지한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: '문의: test@example.com',
            },
        ]

        const results = detectEmails(locations)

        expect(results).toHaveLength(1)
        expect(results[0]).toMatchObject({
            type: 'email',
            value: 'test@example.com',
            preview: 't**t@example.com',
            riskLevel: 'medium',
        })
    })

    it('이메일이 없으면 빈 배열을 반환한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: '이메일 주소가 없습니다.',
            },
        ]

        expect(detectEmails(locations)).toHaveLength(0)
    })

    it('하나의 문자열에 여러 이메일이 있으면 모두 탐지한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: 'test@example.com, admin@example.org',
            },
        ]

        const results = detectEmails(locations)

        expect(results).toHaveLength(2)
        expect(results[0].value).toBe('test@example.com')
        expect(results[1].value).toBe('admin@example.org')
    })

    it('탐지 결과에 원본 위치 정보를 보존한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'csv',
                row: 2,
                dataRowIndex: 0,
                column: 3,
                header: 'email',
                value: 'test@example.com',
            },
        ]

        const results = detectEmails(locations)

        expect(results[0].location).toEqual(locations[0])
    })

    it('이메일이 여러 위치에 있으면 각각 구분한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: 'first@example.com',
            },
            {
                type: 'txt',
                lineNumber: 2,
                value: 'second@example.com',
            },
        ]

        const results = detectEmails(locations)

        expect(results).toHaveLength(2)
        expect(results[0].id).not.toBe(results[1].id)
    })
})