
import type { DetectionResult } from '../detection/detectionTypes'
import type { ParserLocation } from '../parser/parserTypes'
import { maskValue } from './maskingEngine'

type MaskTarget = {
    location: ParserLocation
    start: number
    end: number
    replacement: string
}

function getLocationKey(location: ParserLocation): string {
    switch (location.type) {
        case 'txt':
            return `txt:${location.lineNumber}`

        case 'csv':
            return `csv:${location.dataRowIndex}:${location.column}`

        case 'json':
            return `json:${location.path}`
    }
}

function applyReplacements(
    original: string,
    targets: MaskTarget[]
): string {
    const sortedTargets = [...targets].sort(
        (a, b) => b.start - a.start
    )

    let result = original

    for (const target of sortedTargets) {
        if (
            target.start < 0 ||
            target.end > result.length ||
            target.start >= target.end
        ) {
            continue
        }

        result =
            result.slice(0, target.start) +
            target.replacement +
            result.slice(target.end)
    }

    return result
}

function getJsonPathTokens(path: string): (string | number)[] {
    const tokens: (string | number)[] = []
    const pattern = /\.([a-zA-Z_$][a-zA-Z0-9_$]*)|\[(\d+)\]|\[("(?:\\.|[^"\\])*")\]/g

    let match: RegExpExecArray | null

    while ((match = pattern.exec(path)) !== null) {
        if (match[1] !== undefined) {
            tokens.push(match[1])
        } else if (match[2] !== undefined) {
            tokens.push(Number(match[2]))
        } else if (match[3] !== undefined) {
            tokens.push(JSON.parse(match[3]))
        }
    }

    return tokens
}

function setJsonValue(
    data: unknown,
    path: string,
    value: string
): void {
    const tokens = getJsonPathTokens(path)

    if (tokens.length === 0) return

    let current = data

    for (const token of tokens.slice(0, -1)) {
        if (
            typeof current !== 'object' ||
            current === null
        ) {
            return
        }

        current = (current as Record<string | number, unknown>)[token]
    }

    if (
        typeof current !== 'object' ||
        current === null
    ) {
        return
    }

    ; (current as Record<string | number, unknown>)[
        tokens[tokens.length - 1]
    ] = value
}

export function applyMasking(
    parsedData: unknown,
    detections: DetectionResult[],
    selectedIds: string[]
): unknown {
    const copiedData = structuredClone(parsedData)
    const selectedIdSet = new Set(selectedIds)

    const selectedDetections = detections.filter(
        (detection) => selectedIdSet.has(detection.id)
    )

    const groupedTargets = new Map<string, MaskTarget[]>()

    for (const detection of selectedDetections) {
        const key = getLocationKey(detection.location)
        const targets = groupedTargets.get(key) ?? []

        targets.push({
            location: detection.location,
            start: detection.start,
            end: detection.end,
            replacement: maskValue(detection),
        })

        groupedTargets.set(key, targets)
    }

    for (const targets of groupedTargets.values()) {
        const location = targets[0].location

        switch (location.type) {
            case 'txt': {
                if (!Array.isArray(copiedData)) break

                const index = location.lineNumber - 1
                const original = copiedData[index]

                if (typeof original !== 'string') break

                copiedData[index] = applyReplacements(
                    original,
                    targets
                )
                break
            }

            case 'csv': {
                if (!Array.isArray(copiedData)) break

                const row = copiedData[location.dataRowIndex]

                if (typeof row !== 'object' || row === null) break

                const columnIndex = location.column - 1

                if (Array.isArray(row)) {
                    const original = row[columnIndex]

                    if (typeof original !== 'string') break

                    row[columnIndex] = applyReplacements(
                        original,
                        targets
                    )
                } else {
                    const key = location.header

                    if (key === null) break

                    const original = (row as Record<string, unknown>)[key]

                    if (typeof original !== 'string') break

                        ; (row as Record<string, unknown>)[key] =
                            applyReplacements(original, targets)
                }

                break
            }

            case 'json': {
                const original = targets[0].location.value

                const maskedValue = applyReplacements(
                    original,
                    targets
                )

                setJsonValue(
                    copiedData,
                    location.path,
                    maskedValue
                )
                break
            }
        }
    }

    return copiedData
}
