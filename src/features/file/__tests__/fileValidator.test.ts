
import { describe, it, expect } from 'vitest'
import { validateFile } from '../fileValidator'

function createFile(
    name: string,
    size: number,
): File {
    const file = new File(['a'.repeat(size)], name)
    return file
}

describe('validateFile', () => {
    it('CSV 파일을 허용한다', () => {
        const file = createFile('test.csv', 100)

        expect(() => validateFile(file)).not.toThrow()
    })

    it('TXT 파일을 허용한다', () => {
        const file = createFile('test.txt', 100)

        expect(() => validateFile(file)).not.toThrow()
    })

    it('JSON 파일을 허용한다', () => {
        const file = createFile('test.json', 100)

        expect(() => validateFile(file)).not.toThrow()
    })

    it('확장자가 대문자여도 허용한다', () => {
        const file = createFile('test.CSV', 100)

        expect(() => validateFile(file)).not.toThrow()
    })

    it('빈 파일은 거부한다', () => {
        const file = createFile('test.csv', 0)

        expect(() => validateFile(file)).toThrow(
            '빈 파일은 업로드할 수 없습니다.',
        )
    })

    it('10MB를 초과하는 파일은 거부한다', () => {
        const file = createFile('test.csv', 10 * 1024 * 1024 + 1)

        expect(() => validateFile(file)).toThrow(
            '파일 크기는 10MB를 초과할 수 없습니다.',
        )
    })

    it('10MB 파일은 허용한다', () => {
        const file = createFile('test.csv', 10 * 1024 * 1024)

        expect(() => validateFile(file)).not.toThrow()
    })

    it('지원하지 않는 확장자는 거부한다', () => {
        const file = createFile('test.xlsx', 100)

        expect(() => validateFile(file)).toThrow(
            '지원하지 않는 파일 형식입니다.',
        )
    })

    it('확장자가 없는 파일은 거부한다', () => {
        const file = createFile('test', 100)

        expect(() => validateFile(file)).toThrow(
            '지원하지 않는 파일 형식입니다.',
        )
    })
})
