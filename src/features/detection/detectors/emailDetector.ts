
import type { ParserLocation } from '../../parser/parserTypes'
import type { DetectionResult } from '../detectionTypes'

export function detectEmails(
    locations: ParserLocation[]
): DetectionResult[] {
    const results: DetectionResult[] = []

    const emailRegex =
        /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+/g

    locations.forEach((location, index) => {
        const matches = location.value.matchAll(emailRegex)

        for (const match of matches) {
            const value = match[0]
            const start = match.index
            const end = start + value.length

            results.push({
                id: `email-${index}-${start}`,
                type: 'email',
                value,
                preview: value.replace(
                    /^(.).+(@.*)$/,
                    '$1***$2'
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
