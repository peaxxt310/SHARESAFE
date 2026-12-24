import { useRef, useState } from 'react'
import { readFile } from '../features/file/fileReader'
import { parseTxt } from '../features/parser/parseTxt'
import { parseCsv } from '../features/parser/parseCsv'
import { parseJson } from '../features/parser/parseJson'
import { detectSensitiveData } from '../features/detection/detectionEngine'

function FileUpload() {
    const fileInputRef = useRef<HTMLInputElement>(null)
    const [error, setError] = useState('')
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [isDragging, setIsDragging] = useState(false)

    async function handleFile(file: File) {
        const maxFileSize = 10 * 1024 * 1024
        if (file.size === 0) {
            setError('빈 파일은 업로드할 수 없습니다. 파일 내부를 다시 확인하세요.')
            setSelectedFile(null)
        }
        else if (file.size > maxFileSize) {
            setError('파일 크기는 10MB를 초과할 수 없습니다.')
            setSelectedFile(null)
        }
        else {
            const extension = file.name.split('.').pop()?.toLowerCase()
            const allowedExtensions = ['csv', 'txt', 'json']
            if (extension) {
                const isAllowed = allowedExtensions.includes(extension)
                if (isAllowed) {
                    setError('')
                    setSelectedFile(file)
                    try {
                        const content = await readFile(file)
                        if (extension === 'txt') {
                            console.log('TXT 처리 시작')
                            const result = parseTxt(content)
                            const findings = detectSensitiveData(result.locations)

                            console.log('TXT 탐지 완료:', findings.length, '건')
                        } else if (extension === 'csv') {
                            console.log('CSV 처리 시작')
                            const result = parseCsv(content)
                            const findings = detectSensitiveData(result.locations)

                            console.log('CSV 탐지 완료:', findings.length, '건')
                        } else if (extension === 'json') {
                            console.log('JSON 처리 시작')
                            const result = parseJson(content)
                            const findings = detectSensitiveData(result.locations)

                            console.log('JSON 탐지 완료:', findings.length, '건')
                        }
                    } catch (error) {
                        console.log('바깥쪽 catch 실행:', error)

                        if (error instanceof Error) {
                            setError(error.message)
                        } else {
                            setError('파일을 처리하는 중 알 수 없는 오류가 발생했습니다.')
                        }
                    }
                }
                else {
                    setError('지원하지 않는 파일 형식입니다.')
                    setSelectedFile(null)
                }
            }
            else {
                setError('파일 확장자를 확인할 수 없습니다.')
                setSelectedFile(null)
            }
        }

    }

    return (
        <section className={`upload-section ${isDragging ? 'dragging' : ''}`}
            onDragOver={(event) => {
                event.preventDefault()
            }}
            onDragEnter={() => setIsDragging(true)}
            onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                    setIsDragging(false)
                }
            }}
            onDrop={(event) => {
                event.preventDefault()
                setIsDragging(false)
                const file = event.dataTransfer.files[0]
                if (!file) {
                    return
                }
                handleFile(file)
            }}>
            <div className="upload-icon">↑</div>
            <h2>검사할 파일을 선택하세요</h2>
            <p>파일을 이곳에 끌어다 놓거나 파일 선택 버튼을 눌러주세요.</p>

            <input
                type="file" className="file-input" accept=".csv,.txt,.json"
                ref={fileInputRef}
                onChange={(event) => {
                    const file = event.target.files?.[0]
                    if (!file) {
                        return
                    }
                    /** 파일 선택창 초기화 */
                    event.target.value = ''
                    handleFile(file)
                }
                } />

            <button type="button" className="upload-button"
                onClick={() => fileInputRef.current?.click()}>
                파일 선택하기
            </button>

            <span className="file-types">
                지원 형식: CSV · TXT · JSON
            </span>

            {selectedFile && (
                <div className="selected-file">
                    <div className="file-info">
                        <p>선택된 파일: {selectedFile.name}</p>
                    </div>
                    <div className="file-size">
                        <p>파일 크기: {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB </p>
                    </div>
                </div>
            )}
            {error && <p className="error-message">{error}</p>}
        </section>
    )
}

export default FileUpload