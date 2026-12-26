import Papa from 'papaparse'
import type { ParserResult, CsvLocation } from './parserTypes'

export function parseCsv(
    content: string,
    hasHeader: boolean = true
): ParserResult<string[][] | Record<string, string>[]> {
    const rows: string[][] = []
    const rowNumbers: number[] = []
    const errors: Papa.ParseError[] = []

    let previousCursor = 0
    let currentRowNumber = 1

    Papa.parse<string[]>(content, {
        header: false,
        delimiter: ',',
        skipEmptyLines: false,

        step: (result, parser) => {
            const consumed = content.slice(
                previousCursor,
                result.meta.cursor
            )

            const rowNumber = currentRowNumber

            const lineBreaks = consumed.match(/\r\n|\n|\r/g)
            currentRowNumber += lineBreaks ? lineBreaks.length : 0

            previousCursor = result.meta.cursor

            if (result.errors.length > 0) {
                errors.push(...result.errors)
                parser.abort()
                return
            }

            const row = result.data

            if (row.every((value) => value.trim() === '')) {
                return
            }

            rows.push(row)
            rowNumbers.push(rowNumber)
        },
    })

    if (errors.length > 0) {
        throw new Error(`CSV 파싱 오류: ${errors[0].message}`)
    }

    if (rows.length === 0) {
        throw new Error('CSV 데이터가 비어 있습니다.')
    }

    const headers = hasHeader ? rows[0] : null
    const dataRows = hasHeader ? rows.slice(1) : rows
    const dataRowNumbers = hasHeader ? rowNumbers.slice(1) : rowNumbers

    const data = hasHeader
        ? dataRows.map((row) =>
            Object.fromEntries(
                row.map((value, index) => [
                    headers?.[index] ?? `column${index + 1}`,
                    value,
                ])
            )
        )
        : dataRows

    const locations: CsvLocation[] = []

    dataRows.forEach((row, rowIndex) => {
        row.forEach((value, columnIndex) => {
            locations.push({
                type: 'csv',
                row: dataRowNumbers[rowIndex],
                dataRowIndex: rowIndex,
                column: columnIndex + 1,
                header: headers?.[columnIndex] ?? null,
                value,
            })
        })
    })

    return {
        data,
        locations,
        errors: [],
    }
}