
import { useMemo, useRef, useState } from 'react'
import { scanFile } from '../features/scan/scanService'
import type { ScanResult } from '../features/scan/scanService'
import { applyMasking } from '../features/masking/applyMasking'
import RiskSummaryCard from '../features/scan/components/RiskSummaryCard'
import FindingList from '../features/scan/components/FindingList'
import MaskingPreview from '../features/masking/components/MaskingPreview'
import { validateFile } from '../features/file/fileValidator'

function FileUpload() {
    const fileInputRef = useRef<HTMLInputElement>(null)

    const [error, setError] = useState('')
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [isDragging, setIsDragging] = useState(false)
    const [isScanning, setIsScanning] = useState(false)
    const [scanResult, setScanResult] = useState<ScanResult | null>(null)
    const [selectedIds, setSelectedIds] = useState<string[]>([])

    const maskedData = useMemo(() => {
        if (!scanResult) return null

        return applyMasking(
            scanResult.parsedData,
            scanResult.detections,
            selectedIds
        )
    }, [scanResult, selectedIds])

    async function handleFile(file: File) {
        const maxFileSize = 10 * 1024 * 1024

        setError('')
        setScanResult(null)
        setSelectedIds([])

        if (file.size === 0) {
            setError('빈 파일은 업로드할 수 없습니다.')
            setSelectedFile(null)
            return
        }

        if (file.size > maxFileSize) {
            setError('파일 크기는 10MB를 초과할 수 없습니다.')
            setSelectedFile(null)
            return
        }

        const extension = file.name.split('.').pop()?.toLowerCase()
        const allowedExtensions = ['csv', 'txt', 'json']

        if (!extension || !allowedExtensions.includes(extension)) {
            setError('지원하지 않는 파일 형식입니다.')
            setSelectedFile(null)
            return
        }
        try {
            validateFile(file)
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : '파일을 검증하는 중 오류가 발생했습니다.'
            )
            setSelectedFile(null)
            return
        }

        setSelectedFile(file)
        setIsScanning(true)

        try {
            const result = await scanFile(file)
            setScanResult(result)
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            } else {
                setError('파일을 처리하는 중 알 수 없는 오류가 발생했습니다.')
            }
        } finally {
            setIsScanning(false)
        }
    }

    return (
        <>
            <section
                className={`upload-section ${isDragging ? 'dragging' : ''}`}
                onDragOver={(event) => event.preventDefault()}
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

                    if (file) {
                        handleFile(file)
                    }
                }}
            >
                <div className="upload-icon">↑</div>
                <h2>검사할 파일을 선택하세요</h2>
                <p>파일을 이곳에 끌어다 놓거나 파일 선택 버튼을 눌러주세요.</p>

                <input
                    type="file"
                    className="file-input"
                    accept=".csv,.txt,.json"
                    ref={fileInputRef}
                    onChange={(event) => {
                        const file = event.target.files?.[0]
                        event.target.value = ''

                        if (file) {
                            handleFile(file)
                        }
                    }}
                />

                <button
                    type="button"
                    className="upload-button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isScanning}
                >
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
                            <p>
                                파일 크기: {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                            </p>
                        </div>
                    </div>
                )}

                {isScanning && (
                    <p className="scanning-message">파일 검사 중입니다...</p>
                )}

                {error && <p className="error-message">{error}</p>}
            </section>

            {scanResult && (
                <div className="scan-results">
                    <RiskSummaryCard summary={scanResult.summary} />

                    <FindingList
                        detections={scanResult.detections}
                        selectedIds={selectedIds}
                        onSelectionChange={setSelectedIds}
                    />

                    <MaskingPreview
                        originalData={scanResult.parsedData}
                        maskedData={maskedData}
                        selectedCount={selectedIds.length}
                        fileName={scanResult.fileName}
                        fileType={scanResult.fileType}
                    />
                </div>
            )}
        </>
    )
}

export default FileUpload
