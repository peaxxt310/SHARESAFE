
import type { DetectionType, RiskLevel } from './detectionTypes'

export const riskRules: Record<DetectionType, RiskLevel> = {
    email: 'medium',
    phone: 'medium',
    rrn: 'high',
    token: 'high',
}
