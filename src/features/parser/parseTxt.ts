import type { ParserResult, TxtLocation } from './parserTypes'

export function parseTxt(content: string): ParserResult<string[]> {
    const lines = content.split(/\r?\n/)

    const locations: TxtLocation[] = lines.map((line, index) => ({
        type: 'txt',
        lineNumber: index + 1,
        value: line,
    }))

    return {
        data: lines,
        locations,
        errors: [],
    }
}