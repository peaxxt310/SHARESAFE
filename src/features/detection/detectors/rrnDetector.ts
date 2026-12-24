
import type { ParserLocation } from '../../parser/parserTypes'
import type { DetectionResult } from '../detectionTypes'

export function detectRrns(
    locations: ParserLocation[]
): DetectionResult[] {
    const results: DetectionResult[] = []

    const rrnRegex =
        /(?<!\d)\d{6}-[1-8]\d{6}(?!\d)/g

    locations.forEach((location, index) => {
        const matches = location.value.matchAll(rrnRegex)

        for (const match of matches) {
            const value = match[0]
            const start = match.index
            const end = start + value.length

            results.push({
                id: `rrn-${index}-${start}`,
                type: 'rrn',
                value,
                preview: value.replace(
                    /^(\d{6})-([1-8])\d{6}$/,
                    '$1-$2******'
                ),
                location,
                start,
                end,
                riskLevel: 'high',
            })
        }
    })

    return results
}
