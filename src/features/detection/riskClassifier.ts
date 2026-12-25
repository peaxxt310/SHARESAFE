
import type { DetectionResult, RiskLevel } from './detectionTypes'
import { riskRules } from './riskRules'

export function classifyRisk(
    detection: DetectionResult,
): RiskLevel {
    return riskRules[detection.type]
}

export function classifyDetections(
    detections: DetectionResult[],
): DetectionResult[] {
    return detections.map((detection) => ({
        ...detection,
        riskLevel: classifyRisk(detection),
    }))
}

export type RiskSummary = {
    total: number
    high: number
    medium: number
    low: number
}

export function summarizeRisk(
    detections: DetectionResult[],
): RiskSummary {
    return {
        total: detections.length,
        high: detections.filter(
            (detection) => detection.riskLevel === 'high',
        ).length,
        medium: detections.filter(
            (detection) => detection.riskLevel === 'medium',
        ).length,
        low: detections.filter(
            (detection) => detection.riskLevel === 'low',
        ).length,
    }
}
