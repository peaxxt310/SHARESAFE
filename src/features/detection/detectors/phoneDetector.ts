
import type { ParserLocation } from '../../parser/parserTypes'
import type { DetectionResult } from '../detectionTypes'

export function detectPhones(
    locations: ParserLocation[]
): DetectionResult[] {
    const results: DetectionResult[] = []

    const phoneRegex =
        /(?<!\d)(?:0\d{1,2})-?\d{3,4}-?\d{4}(?!\d)/g

    locations.forEach((location, index) => {
        const matches = location.value.matchAll(phoneRegex)

        for (const match of matches) {
            const value = match[0]
            const start = match.index
            const end = start + value.length

            results.push({
                id: `phone-${index}-${start}`,
                type: 'phone',
                value,
                preview: value.replace(
                    /(\d{2,3})-?(\d{3,4})-?(\d{4})/,
                    '$1-****-$3'
                ),
                location,
                start,
                end,
                riskLevel: 'medium',
            })
        }
    })

    return results
}
