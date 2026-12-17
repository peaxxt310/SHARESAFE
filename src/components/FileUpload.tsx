import { useRef, useState } from 'react'

function FileUpload() {
    const fileInputRef = useRef<HTMLInputElement>(null)
    const [error, setError] = useState('')


    return (
        <section className="upload-section">
            <div className="upload-icon">↑</div>
            <h2>검사할 파일을 선택하세요</h2>
            <p>파일을 이곳에 끌어다 놓거나 파일 선택 버튼을 눌러주세요.</p>

            <input
                type="file" accept=".csv,.txt,.json"
                ref={fileInputRef}
                onChange={(event) => {
                    const file = event.target.files?.[0]
                    console.log(file?.name)
                    console.log(file?.size)
                    console.log(file?.type)
                    const fileSizeMB = file ? file.size / (1024 * 1024) : 0
                    const maxFileSize = 10 * 1024 * 1024
                    if (!file) {
                        return
                    }
                    if (file.size > maxFileSize) {
                        setError('파일 크기는 10MB를 초과할 수 없습니다.')
                    }
                    else {
                        const extension = file.name.split('.').pop()?.toLowerCase()
                        const allowedExtensions = ['csv', 'txt', 'json']
                        if (extension) {
                            const isAllowed = allowedExtensions.includes(extension)
                            if (isAllowed) {
                                setError('')
                            } else {
                                setError('지원하지 않는 파일 형식입니다.')
                            }
                        }
                        else {
                            setError('파일 확장자를 확인할 수 없습니다.')
                        }
                    }
                    console.log(fileSizeMB.toFixed(2))
                }
                } />

            <button type="button" className="upload-button"
                onClick={() => fileInputRef.current?.click()}>
                파일 선택하기
            </button>

            <span className="file-types">
                지원 형식: CSV · TXT · JSON
            </span>
            {error && <p className="error-message">{error}</p>}
        </section>
    )
}

export default FileUpload