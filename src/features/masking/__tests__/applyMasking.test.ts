
import { describe, it, expect } from 'vitest'
import { applyMasking } from '../applyMasking'
import type { DetectionResult } from '../../detection/detectionTypes'
import type { ParserLocation } from '../../parser/parserTypes'

function createDetection(
    id: string,
    type: DetectionResult['type'],
    value: string,
    location: ParserLocation
): DetectionResult {
    const start = location.value.indexOf(value)

    return {
        id,
        type,
        value,
        preview: value,
        location,
        start,
        end: start + value.length,
        riskLevel: type === 'email' || type === 'phone'
            ? 'medium'
            : 'high',
    }
}

describe('applyMasking', () => {
    it('TXT 데이터에서 선택한 이메일을 마스킹한다', () => {
        const original = [
            '이메일: test@example.com',
            '전화번호: 010-1234-5678',
        ]

        const location: ParserLocation = {
            type: 'txt',
            lineNumber: 1,
            value: original[0],
        }

        const detections = [
            createDetection(
                'email-1',
                'email',
                'test@example.com',
                location
            ),
        ]

        const result = applyMasking(
            original,
            detections,
            ['email-1']
        ) as string[]

        expect(result[0]).toBe('이메일: t**t@example.com')
        expect(result[1]).toBe('전화번호: 010-1234-5678')
    })

    it('CSV 데이터에서 선택한 전화번호를 마스킹한다', () => {
        const original = [
            { name: '홍길동', phone: '010-1234-5678' },
        ]

        const location: ParserLocation = {
            type: 'csv',
            row: 2,
            dataRowIndex: 0,
            column: 2,
            header: 'phone',
            value: '010-1234-5678',
        }

        const detections = [
            createDetection(
                'phone-1',
                'phone',
                '010-1234-5678',
                location
            ),
        ]

        const result = applyMasking(
            original,
            detections,
            ['phone-1']
        ) as typeof original

        expect(result[0].phone).toBe('010-****-5678')
        expect(result[0].name).toBe('홍길동')
    })

    it('JSON 중첩 객체의 이메일을 마스킹한다', () => {
        const original = {
            user: {
                email: 'test@example.com',
            },
        }

        const location: ParserLocation = {
            type: 'json',
            path: '$.user.email',
            value: 'test@example.com',
        }

        const detections = [
            createDetection(
                'email-1',
                'email',
                'test@example.com',
                location
            ),
        ]

        const result = applyMasking(
            original,
            detections,
            ['email-1']
        ) as typeof original

        expect(result.user.email).toBe('t**t@example.com')
    })

    it('선택하지 않은 탐지 항목은 마스킹하지 않는다', () => {
        const original = ['test@example.com']

        const location: ParserLocation = {
            type: 'txt',
            lineNumber: 1,
            value: original[0],
        }

        const detections = [
            createDetection(
                'email-1',
                'email',
                'test@example.com',
                location
            ),
        ]

        const result = applyMasking(
            original,
            detections,
            []
        ) as string[]

        expect(result[0]).toBe('test@example.com')
    })

    it('원본 데이터는 변경하지 않는다', () => {
        const original = ['이메일: test@example.com']
        const originalCopy = structuredClone(original)

        const location: ParserLocation = {
            type: 'txt',
            lineNumber: 1,
            value: original[0],
        }

        const detections = [
            createDetection(
                'email-1',
                'email',
                'test@example.com',
                location
            ),
        ]

        applyMasking(original, detections, ['email-1'])

        expect(original).toEqual(originalCopy)
    })

    it('같은 문자열에 있는 여러 항목을 모두 마스킹한다', () => {
        const original = [
            'test@example.com / 010-1234-5678',
        ]

        const location: ParserLocation = {
            type: 'txt',
            lineNumber: 1,
            value: original[0],
        }

        const detections = [
            createDetection(
                'email-1',
                'email',
                'test@example.com',
                location
            ),
            createDetection(
                'phone-1',
                'phone',
                '010-1234-5678',
                location
            ),
        ]

        const result = applyMasking(
            original,
            detections,
            ['email-1', 'phone-1']
        ) as string[]

        expect(result[0]).toBe('t**t@example.com / 010-****-5678')
    })
})
