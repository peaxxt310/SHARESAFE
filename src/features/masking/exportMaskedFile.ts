
import Papa from 'papaparse'

type FileType = 'csv' | 'txt' | 'json'

type ExportMaskedFileParams = {
    fileName: string
    fileType: FileType
    data: unknown
}

export function exportMaskedFile({
    fileName,
    fileType,
    data,
}: ExportMaskedFileParams): void {
    let content: string
    let mimeType: string

    switch (fileType) {
        case 'csv':
            if (
                !Array.isArray(data) ||
                (data.length > 0 &&
                    typeof data[0] !== 'object')
            ) {
                throw new Error('CSV 데이터 형식이 올바르지 않습니다.')
            }

            content = Papa.unparse(data as object[] | string[][])
            mimeType = 'text/csv;charset=utf-8;'
            break

        case 'txt':
            if (
                !Array.isArray(data) ||
                !data.every((line) => typeof line === 'string')
            ) {
                throw new Error('TXT 데이터 형식이 올바르지 않습니다.')
            }

            content = data.join('\n')
            mimeType = 'text/plain;charset=utf-8;'
            break

        case 'json':
            content = JSON.stringify(data, null, 2)
            mimeType = 'application/json;charset=utf-8;'
            break

        default:
            throw new Error('지원하지 않는 파일 형식입니다.')
    }

    const baseName = fileName.replace(/\.[^.]+$/, '')
    const downloadName = `${baseName}_masked.${fileType}`

    const blob = new Blob(['\uFEFF', content], {
        type: mimeType,
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = downloadName

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    URL.revokeObjectURL(url)
}
