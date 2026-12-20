
export function parseTxt(content: string) {
    // 문자열을 줄 단위로 분리
    const lines = content.split(/\r?\n/)
    return lines.map((line, index) => {
        return { lineNumber: index + 1, content: line }
    })
}
