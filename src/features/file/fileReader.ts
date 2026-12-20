
export async function readFile(file: File): Promise<string> {
    let content: string
    try {
        content = await file.text()
    } catch (error) {
        throw new Error('파일을 읽는 중 문제가 발생했습니다.')
    }
    if (content.trim() === '') {
        throw new Error('파일 내용이 비어 있습니다.')
    }

    return content
}


