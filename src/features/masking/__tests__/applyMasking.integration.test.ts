
import { describe, it, expect } from 'vitest'
import { scanFile } from '../../scan/scanService'
import { applyMasking } from '../applyMasking'

describe('파일 검사부터 마스킹까지 통합 테스트', () => {
    it('TXT에서 선택한 이메일만 마스킹하고 원본을 유지한다', async () => {
        const file = new File(
            ['첫 번째 test@example.com 두 번째 admin@example.com'],
            'sample.txt'
        )

        const scanResult = await scanFile(file)
        const originalData = structuredClone(scanResult.parsedData)

        const firstDetection = scanResult.detections[0]

        const maskedData = applyMasking(
            scanResult.parsedData,
            scanResult.detections,
            [firstDetection.id]
        ) as string[]

        expect(maskedData[0]).toContain('t**t@example.com')
        expect(maskedData[0]).toContain('admin@example.com')
        expect(scanResult.parsedData).toEqual(originalData)
    })

    it('TXT의 같은 문자열에 있는 여러 이메일을 모두 마스킹한다', async () => {
        const file = new File(
            ['test@example.com admin@example.com'],
            'sample.txt'
        )

        const scanResult = await scanFile(file)

        const maskedData = applyMasking(
            scanResult.parsedData,
            scanResult.detections,
            scanResult.detections.map((detection) => detection.id)
        ) as string[]

        expect(maskedData[0]).toBe(
            't**t@example.com a***n@example.com'
        )
    })

    it('CSV에서 선택한 이메일 셀을 마스킹한다', async () => {
        const file = new File(
            ['name,email\n홍길동,test@example.com'],
            'sample.csv'
        )

        const scanResult = await scanFile(file)

        const maskedData = applyMasking(
            scanResult.parsedData,
            scanResult.detections,
            scanResult.detections.map((detection) => detection.id)
        ) as Record<string, string>[]

        expect(maskedData[0].email).toBe('t**t@example.com')
        expect(maskedData[0].name).toBe('홍길동')
    })

    it('JSON의 중첩된 이메일 값을 마스킹한다', async () => {
        const file = new File(
            [
                JSON.stringify({
                    user: {
                        email: 'test@example.com',
                    },
                }),
            ],
            'sample.json'
        )

        const scanResult = await scanFile(file)

        const maskedData = applyMasking(
            scanResult.parsedData,
            scanResult.detections,
            scanResult.detections.map((detection) => detection.id)
        ) as {
            user: {
                email: string
            }
        }

        expect(maskedData.user.email).toBe('t**t@example.com')
        expect(
            (scanResult.parsedData as typeof maskedData).user.email
        ).toBe('test@example.com')
    })
})
