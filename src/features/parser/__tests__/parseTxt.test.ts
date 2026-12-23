import { describe, it, expect } from 'vitest'
import { parseTxt } from '../parseTxt'

describe('parseTxt', () => {
    it('TXT 데이터를 줄 단위로 분리해야 한다.', () => {
        const content = '홍길동\ntest@example.com\n김철수'

        const result = parseTxt(content)

        expect(result.data).toEqual([
            '홍길동',
            'test@example.com',
            '김철수',
        ])

        expect(result.locations).toEqual([
            {
                type: 'txt',
                lineNumber: 1,
                value: '홍길동',
            },
            {
                type: 'txt',
                lineNumber: 2,
                value: 'test@example.com',
            },
            {
                type: 'txt',
                lineNumber: 3,
                value: '김철수',
            },
        ])

        expect(result.errors).toEqual([])
    })

    it('빈 줄도 원본 줄 번호와 함께 보존해야 한다.', () => {
        const content = '홍길동\n\n김철수'

        const result = parseTxt(content)

        expect(result.locations[1]).toEqual({
            type: 'txt',
            lineNumber: 2,
            value: '',
        })

        expect(result.locations[2]).toMatchObject({
            type: 'txt',
            lineNumber: 3,
        })

    })
})