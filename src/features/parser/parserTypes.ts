export type TxtLocation = {
    type: 'txt'
    lineNumber: number
    value: string
}

export type CsvLocation = {
    type: 'csv'
    row: number
    dataRowIndex: number
    column: number
    header: string | null
    value: string
}

export type JsonLocation = {
    type: 'json'
    path: string
    value: string
}

export type ParserLocation =
    | TxtLocation
    | CsvLocation
    | JsonLocation

export type ParserResult<T> = {
    data: T
    locations: ParserLocation[]
    errors: string[]
}