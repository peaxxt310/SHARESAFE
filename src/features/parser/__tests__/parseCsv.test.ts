import { describe, it, expect } from 'vitest'
import { parseCsv } from '../parseCsv'

describe('parseCsv', () => {
    it('헤더가 있는 CSV 데이터를 객체 형태로 변환해야 한다.', () => {
        const content =
            'name,email\n홍길동,test@example.com\n김철수,kim@example.com'

        const result = parseCsv(content)

        expect(result.data).toEqual([
            {
                name: '홍길동',
                email: 'test@example.com',
            },
            {
                name: '김철수',
                email: 'kim@example.com',
            },
        ])

        expect(result.locations).toContainEqual({
            type: 'csv',
            row: 2,
            dataRowIndex: 0,
            column: 1,
            header: 'name',
            value: '홍길동',
        })

        expect(result.errors).toEqual([])
    })

    it('헤더가 없는 CSV 데이터를 배열 형태로 변환해야 한다.', () => {
        const content = '홍길동,test@example.com'

        const result = parseCsv(content, false)

        expect(result.data).toEqual([
            ['홍길동', 'test@example.com'],
        ])

        expect(result.locations).toContainEqual({
            type: 'csv',
            row: 1,
            dataRowIndex: 0,
            column: 2,
            header: null,
            value: 'test@example.com',
        })
    })

    it('빈 행이 있어도 원본 행 번호를 유지해야 한다.', () => {
        const content =
            'name,email\n홍길동,test@example.com\n\n김철수,kim@example.com'

        const result = parseCsv(content)

        expect(result.locations).toContainEqual({
            type: 'csv',
            row: 4,
            dataRowIndex: 1,
            column: 1,
            header: 'name',
            value: '김철수',
        })
    })

    it('잘못된 CSV 따옴표 구조에서 오류를 발생시켜야 한다.', () => {
        const content = 'name,email\n홍길동,"test@example.com'

        expect(() => parseCsv(content)).toThrow()
    })
})