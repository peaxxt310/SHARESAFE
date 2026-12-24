
import type { ParserLocation } from '../parser/parserTypes'

export type DetectionType =
    | 'email'
    | 'phone'
    | 'rrn'
    | 'token'

export type RiskLevel =
    | 'high'
    | 'medium'
    | 'low'

export type DetectionResult = {
    id: string
    type: DetectionType
    value: string
    preview: string
    location: ParserLocation
    start: number
    end: number
    riskLevel: RiskLevel
}
