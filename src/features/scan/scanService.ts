
import { readFile } from '../file/fileReader'

import { parseTxt } from '../parser/parseTxt'
import { parseCsv } from '../parser/parseCsv'
import { parseJson } from '../parser/parseJson'

import type { ParserResult } from '../parser/parserTypes'
import type { ParserLocation } from '../parser/parserTypes'

import { detectSensitiveData } from '../detection/detectionEngine'
import {
    classifyDetections,
    summarizeRisk,
} from '../detection/riskClassifier'

import type { DetectionResult } from '../detection/detectionTypes'
import type { RiskSummary } from '../detection/riskClassifier'

export type ScanResult = {
    fileName: string
    fileType: 'txt' | 'csv' | 'json'
    parsedData: unknown
    detections: DetectionResult[]
    summary: RiskSummary
}

export async function scanFile(file: File): Promise<ScanResult> {
    const extension = file.name.split('.').pop()?.toLowerCase()

    let parsedResult: ParserResult<unknown>
    let fileType: ScanResult['fileType']

    const content = await readFile(file)

    switch (extension) {
        case 'txt':
            parsedResult = parseTxt(content)
            fileType = 'txt'
            break

        case 'csv':
            parsedResult = parseCsv(content)
            fileType = 'csv'
            break

        case 'json':
            parsedResult = parseJson(content)
            fileType = 'json'
            break

        default:
            throw new Error('지원하지 않는 파일 형식입니다.')
    }

    const locations: ParserLocation[] = parsedResult.locations

    const detected = detectSensitiveData(locations)
    const detections = classifyDetections(detected)
    const summary = summarizeRisk(detections)

    return {
        fileName: file.name,
        fileType,
        parsedData: parsedResult.data,
        detections,
        summary,
    }
}
