
import { describe, it, expect } from 'vitest'
import { parseJson } from '../parseJson'

describe('parseJson', () => {
    it('객체 내부 문자열과 JSONPath를 추출해야 한다.', () => {
        const content = JSON.stringify({
            user: {
                name: '홍길동',
                email: 'test@example.com',
            },
            age: 25,
        })

        const result = parseJson(content)

        expect(result.locations).toEqual([
            {
                type: 'json',
                path: '$.user.name',
                value: '홍길동',
            },
            {
                type: 'json',
                path: '$.user.email',
                value: 'test@example.com',
            },
        ])

        expect(result.errors).toEqual([])
    })

    it('배열 내부 문자열의 위치를 추출해야 한다.', () => {
        const content = JSON.stringify([
            '홍길동',
            '김철수',
            { email: 'test@example.com' },
        ])

        const result = parseJson(content)

        expect(result.locations).toEqual([
            {
                type: 'json',
                path: '$[0]',
                value: '홍길동',
            },
            {
                type: 'json',
                path: '$[1]',
                value: '김철수',
            },
            {
                type: 'json',
                path: '$[2].email',
                value: 'test@example.com',
            },
        ])
    })

    it('공백이 포함된 키를 올바른 JSONPath로 표현해야 한다.', () => {
        const content = '{"user info": {"email": "test@example.com"}}'

        const result = parseJson(content)

        expect(result.locations[0]).toMatchObject({
            type: 'json',
            path: '$["user info"].email',
        })
    })

    it('잘못된 JSON 문법에서 오류를 발생시켜야 한다.', () => {
        expect(() => parseJson('{"name":')).toThrow(
            'JSON 형식이 올바르지 않습니다.'
        )
    })

    it('최상위 문자열 JSON을 거부해야 한다.', () => {
        expect(() => parseJson('"홍길동"')).toThrow(
            '지원하지 않는 JSON 구조입니다.'
        )
    })

    it('공백만 있는 데이터를 거부해야 한다.', () => {
        expect(() => parseJson('   ')).toThrow(
            'JSON 데이터가 비어 있습니다.'
        )
    })
})
