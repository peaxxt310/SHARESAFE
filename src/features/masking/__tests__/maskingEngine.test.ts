
import { describe, it, expect } from 'vitest'
import { maskDetections } from '../maskingEngine'
import type { DetectionResult } from '../../detection/detectionTypes'

const mockDetections: DetectionResult[] = [
    {
        id: 'email-0-0',
        type: 'email',
        value: 'user@example.com',
        preview: 'u***@example.com',
        location: {
            type: 'txt',
            lineNumber: 1,
            value: 'user@example.com',
        },
        start: 0,
        end: 16,
        riskLevel: 'medium',
    },
    {
        id: 'phone-1-0',
        type: 'phone',
        value: '010-1234-5678',
        preview: '010-****-5678',
        location: {
            type: 'txt',
            lineNumber: 2,
            value: '010-1234-5678',
        },
        start: 0,
        end: 13,
        riskLevel: 'medium',
    },
    {
        id: 'rrn-2-0',
        type: 'rrn',
        value: '900101-1234567',
        preview: '900101-1******',
        location: {
            type: 'txt',
            lineNumber: 3,
            value: '900101-1234567',
        },
        start: 0,
        end: 14,
        riskLevel: 'high',
    },
    {
        id: 'token-3-0',
        type: 'token',
        value: 'sk_test_abcdefghijklmnop',
        preview: '[REDACTED_TOKEN]',
        location: {
            type: 'txt',
            lineNumber: 4,
            value: 'sk_test_abcdefghijklmnop',
        },
        start: 0,
        end: 25,
        riskLevel: 'high',
    },
]

describe('maskDetections', () => {
    it('선택한 이메일만 마스킹한다', () => {
        const result = maskDetections(
            mockDetections,
            ['email-0-0']
        )

        expect(result[0].value).toBe('u**r@example.com')
        expect(result[1].value).toBe('010-1234-5678')
    })

    it('여러 유형의 선택 항목을 마스킹한다', () => {
        const result = maskDetections(
            mockDetections,
            ['email-0-0', 'phone-1-0', 'rrn-2-0', 'token-3-0']
        )

        expect(result[0].value).toBe('u**r@example.com')
        expect(result[1].value).toBe('010-****-5678')
        expect(result[2].value).toBe('900101-1******')
        expect(result[3].value).toBe('[REDACTED_TOKEN]')
    })

    it('선택된 항목이 없으면 모든 값을 유지한다', () => {
        const result = maskDetections(mockDetections, [])

        expect(result.map((item) => item.value)).toEqual(
            mockDetections.map((item) => item.value)
        )
    })

    it('마스킹 후에도 원본 탐지 결과를 변경하지 않는다', () => {
        const originalValues = mockDetections.map(
            (item) => item.value
        )

        maskDetections(mockDetections, ['email-0-0', 'phone-1-0'])

        expect(mockDetections.map((item) => item.value)).toEqual(
            originalValues
        )
    })

    it('원본 location 데이터도 변경하지 않는다', () => {
        const originalLocationValues = mockDetections.map(
            (item) => item.location.value
        )

        maskDetections(mockDetections, [
            'email-0-0',
            'phone-1-0',
            'rrn-2-0',
            'token-3-0',
        ])

        expect(mockDetections.map((item) => item.location.value)).toEqual(
            originalLocationValues
        )
    })
})
