import type { ParserResult, JsonLocation } from './parserTypes'

function extractStrings(
    value: unknown,
    path: string,
    locations: JsonLocation[]
): void {
    if (typeof value === 'string') {
        locations.push({
            type: 'json',
            path,
            value,
        })
        return
    }

    if (Array.isArray(value)) {
        value.forEach((item, index) => {
            extractStrings(item, `${path}[${index}]`, locations)
        })
        return
    }

    if (typeof value === 'object' && value !== null) {
        Object.entries(value).forEach(([key, item]) => {
            const keyPath = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key)
                ? `${path}.${key}`
                : `${path}[${JSON.stringify(key)}]`

            extractStrings(item, keyPath, locations)
        })
    }
}

export function parseJson(content: string): ParserResult<unknown> {
    if (content.trim() === '') {
        throw new Error('JSON 데이터가 비어 있습니다.')
    }

    let data: unknown

    try {
        data = JSON.parse(content)
    } catch {
        throw new Error('JSON 형식이 올바르지 않습니다.')
    }

    if (
        typeof data !== 'object' ||
        data === null
    ) {
        throw new Error('지원하지 않는 JSON 구조입니다.')
    }

    const locations: JsonLocation[] = []

    extractStrings(data, '$', locations)

    return {
        data,
        locations,
        errors: [],
    }
}