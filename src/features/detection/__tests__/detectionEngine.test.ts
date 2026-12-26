
import { describe, it, expect } from 'vitest'
import { detectSensitiveData } from '../detectionEngine'
import type { ParserLocation } from '../../parser/parserTypes'

describe('detectSensitiveData', () => {
    it('이메일, 전화번호, 주민등록번호, 토큰을 통합 탐지한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: '이메일: test@example.com',
            },
            {
                type: 'txt',
                lineNumber: 2,
                value: '전화번호: 010-1234-5678',
            },
            {
                type: 'txt',
                lineNumber: 3,
                value: '주민번호: 900101-1234567',
            },
            {
                type: 'txt',
                lineNumber: 4,
                value: 'API Key: sk_test_abcdefghijklmnopqrstuvwxyz',
            },
        ]

        const results = detectSensitiveData(locations)

        expect(results).toHaveLength(4)
        expect(results.map((result) => result.type)).toEqual([
            'email',
            'phone',
            'rrn',
            'token',
        ])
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

        const results = detectSensitiveData(locations)

        expect(results[0].location).toEqual(locations[0])
    })

    it('탐지 결과에 정확한 시작 및 끝 인덱스를 반환한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: '연락처는 test@example.com 입니다.',
            },
        ]

        const results = detectSensitiveData(locations)
        const result = results[0]

        expect(
            locations[0].value.slice(result.start, result.end)
        ).toBe(result.value)
    })

    it('민감정보가 없으면 빈 배열을 반환한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: '일반적인 문장입니다.',
            },
        ]

        expect(detectSensitiveData(locations)).toEqual([])
    })

    it('여러 민감정보가 포함된 문자열을 모두 탐지한다', () => {
        const locations: ParserLocation[] = [
            {
                type: 'txt',
                lineNumber: 1,
                value: 'test@example.com / 010-1234-5678',
            },
        ]

        const results = detectSensitiveData(locations)

        expect(results).toHaveLength(2)
        expect(results.map((result) => result.type)).toEqual([
            'email',
            'phone',
        ])
    })
})
