
import { describe, it, expect } from 'vitest'
import type { DetectionResult } from '../detectionTypes'
import {
    classifyRisk,
    classifyDetections,
    summarizeRisk,
} from '../riskClassifier'

const mockDetections: DetectionResult[] = [
    {
        id: '1',
        type: 'email',
        value: 'test@example.com',
        preview: 't***@example.com',
        location: {
            type: 'txt',
            lineNumber: 1,
            value: 'test@example.com',
        },
        start: 0,
        end: 16,
        riskLevel: 'medium',
    },
    {
        id: '2',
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
        id: '3',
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
]

describe('riskClassifier', () => {
    it('탐지 유형에 맞는 위험도를 반환한다', () => {
        expect(classifyRisk(mockDetections[0])).toBe('medium')
        expect(classifyRisk(mockDetections[2])).toBe('high')
    })

    it('전체 탐지 결과에 위험도를 적용한다', () => {
        const results = classifyDetections(mockDetections)

        expect(results).toHaveLength(3)
        expect(results[0].riskLevel).toBe('medium')
        expect(results[2].riskLevel).toBe('high')
    })

    it('위험도별 탐지 건수를 집계한다', () => {
        const summary = summarizeRisk(mockDetections)

        expect(summary).toEqual({
            total: 3,
            high: 1,
            medium: 2,
            low: 0,
        })
    })

    it('탐지 결과가 없으면 모든 건수를 0으로 반환한다', () => {
        expect(summarizeRisk([])).toEqual({
            total: 0,
            high: 0,
            medium: 0,
            low: 0,
        })
    })
})
