
import { describe, it, expect } from 'vitest'
import { scanFile } from '../scanService'

describe('scanFile 통합 테스트', () => {
    it('TXT 파일에서 민감정보를 탐지하고 위험도를 분류한다', async () => {
        const file = new File(
            ['문의 이메일은 test@example.com 입니다.'],
            'sample.txt',
            { type: 'text/plain' }
        )

        const result = await scanFile(file)

        expect(result.fileName).toBe('sample.txt')
        expect(result.fileType).toBe('txt')
        expect(result.detections.length).toBeGreaterThan(0)
        expect(result.detections[0].type).toBe('email')
        expect(result.detections[0].riskLevel).toBe('medium')
        expect(result.summary.total).toBe(1)
        expect(result.summary.medium).toBe(1)
    })

    it('CSV 파일에서 민감정보를 탐지하고 원본 위치를 유지한다', async () => {
        const file = new File(
            ['name,email\n홍길동,test@example.com'],
            'sample.csv',
            { type: 'text/csv' }
        )

        const result = await scanFile(file)

        expect(result.fileType).toBe('csv')
        expect(result.detections).toHaveLength(1)
        expect(result.detections[0].type).toBe('email')
        expect(result.detections[0].location).toMatchObject({
            type: 'csv',
            row: 2,
            column: 2,
            header: 'email',
        })
        expect(result.summary.total).toBe(1)
    })

    it('JSON 파일에서 중첩된 민감정보를 탐지한다', async () => {
        const file = new File(
            [
                JSON.stringify({
                    user: {
                        email: 'test@example.com',
                    },
                }),
            ],
            'sample.json',
            { type: 'application/json' }
        )

        const result = await scanFile(file)

        expect(result.fileType).toBe('json')
        expect(result.detections).toHaveLength(1)
        expect(result.detections[0].type).toBe('email')
        expect(result.detections[0].location).toMatchObject({
            type: 'json',
            path: '$.user.email',
        })
        expect(result.summary.total).toBe(1)
    })

    it('민감정보가 없는 파일은 탐지 결과가 0건이다', async () => {
        const file = new File(
            ['안녕하세요. 일반적인 문장입니다.'],
            'normal.txt',
            { type: 'text/plain' }
        )

        const result = await scanFile(file)

        expect(result.detections).toHaveLength(0)
        expect(result.summary).toMatchObject({
            total: 0,
            high: 0,
            medium: 0,
            low: 0,
        })
    })

    it('지원하지 않는 확장자는 오류를 반환한다', async () => {
        const file = new File(['test'], 'sample.xlsx')

        await expect(scanFile(file)).rejects.toThrow(
            '지원하지 않는 파일 형식입니다.'
        )
    })
})
