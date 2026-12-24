
import type { ParserLocation } from '../../parser/parserTypes'
import type { DetectionResult } from '../detectionTypes'

export function detectTokens(
    locations: ParserLocation[]
): DetectionResult[] {
    const results: DetectionResult[] = []

    const tokenPatterns = [
        /\b(?:sk|pk|api|key|token|secret)[-_][a-zA-Z0-9_-]{16,}\b/gi,
        /\b[a-zA-Z0-9_-]{32,}\b/g,
    ]

    locations.forEach((location, index) => {
        tokenPatterns.forEach((pattern, patternIndex) => {
            const matches = location.value.matchAll(pattern)

            for (const match of matches) {
                const value = match[0]
                const start = match.index

                const alreadyDetected = results.some(
                    (result) =>
                        result.location === location &&
                        result.start === start &&
                        result.end === start + value.length
                )

                if (alreadyDetected) {
                    continue
                }

                results.push({
                    id: `token-${index}-${start}-${patternIndex}`,
                    type: 'token',
                    value,
                    preview: '[REDACTED_TOKEN]',
                    location,
                    start,
                    end: start + value.length,
                    riskLevel: 'high',
                })
            }
        })
    })

    return results
}
