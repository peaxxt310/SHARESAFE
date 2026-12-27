const MAX_FILE_SIZE = 10 * 1024 * 1024

const ALLOWED_EXTENSIONS = ['csv', 'txt', 'json']

export function validateFile(file: File): void {
    if (file.size === 0) {
        throw new Error('빈 파일은 업로드할 수 없습니다.')
    }

    if (file.size > MAX_FILE_SIZE) {
        throw new Error('파일 크기는 10MB를 초과할 수 없습니다.')
    }

    const extension = file.name.split('.').pop()?.toLowerCase()

    if (!extension || !ALLOWED_EXTENSIONS.includes(extension)) {
        throw new Error('지원하지 않는 파일 형식입니다.')
    }
}