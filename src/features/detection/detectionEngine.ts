
import type { ParserLocation } from '../parser/parserTypes'
import type { DetectionResult } from './detectionTypes'

import { detectEmails } from './detectors/emailDetector'
import { detectPhones } from './detectors/phoneDetector'
import { detectRrns } from './detectors/rrnDetector'
import { detectTokens } from './detectors/tokenDetector'

export function detectSensitiveData(
    locations: ParserLocation[]
): DetectionResult[] {
    const emailResults = detectEmails(locations)
    const phoneResults = detectPhones(locations)
    const rrnResults = detectRrns(locations)
    const tokenResults = detectTokens(locations)

    return [
        ...emailResults,
        ...phoneResults,
        ...rrnResults,
        ...tokenResults,
    ]
}
