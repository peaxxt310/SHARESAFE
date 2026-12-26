
import type { DetectionResult } from '../detection/detectionTypes'

import { maskEmail } from './maskEmail'
import { maskPhone } from './maskPhone'
import { maskRrn } from './maskRrn'
import { maskToken } from './maskToken'

export function maskValue(detection: DetectionResult): string {
    switch (detection.type) {
        case 'email':
            return maskEmail(detection.value)

        case 'phone':
            return maskPhone(detection.value)

        case 'rrn':
            return maskRrn(detection.value)

        case 'token':
            return maskToken(detection.value)

        default:
            return detection.value
    }
}

export function maskDetections(
    detections: DetectionResult[],
    selectedIds: string[]
): DetectionResult[] {
    const selectedIdSet = new Set(selectedIds)

    return detections.map((detection) => {
        if (!selectedIdSet.has(detection.id)) {
            return { ...detection }
        }

        return {
            ...detection,
            value: maskValue(detection),
            preview: maskValue(detection),
        }
    })
}
