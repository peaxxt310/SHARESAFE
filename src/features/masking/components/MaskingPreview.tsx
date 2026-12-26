
import { exportMaskedFile } from '../exportMaskedFile'

type MaskingPreviewProps = {
    originalData: unknown
    maskedData: unknown
    selectedCount: number
    fileName: string
    fileType: 'csv' | 'txt' | 'json'
}

function MaskingPreview({
    originalData,
    maskedData,
    selectedCount,
    fileName,
    fileType,
}: MaskingPreviewProps) {
    function handleDownload() {
        try {
            exportMaskedFile({
                fileName,
                fileType,
                data: maskedData,
            })
        } catch {
            alert('파일 다운로드 중 오류가 발생했습니다.')
        }
    }

    return (
        <section className="masking-result">
            <div className="masking-result-header">
                <h2>마스킹 결과 미리보기</h2>
                <p>
                    선택한 {selectedCount}개 항목이 마스킹된 결과입니다.
                </p>
            </div>

            <div className="masking-preview-grid">
                <div className="masking-preview-item">
                    <h3>원본 데이터</h3>
                    <pre>
                        {JSON.stringify(originalData, null, 2)}
                    </pre>
                </div>

                <div className="masking-preview-item">
                    <h3>마스킹 데이터</h3>
                    <pre>
                        {JSON.stringify(maskedData, null, 2)}
                    </pre>
                </div>
            </div>

            <p className="masking-notice">
                원본 파일은 변경되지 않으며, 마스킹 데이터는 별도로 생성됩니다.
            </p>

            <button
                type="button"
                className="download-button"
                onClick={handleDownload}
            >
                마스킹 파일 다운로드
            </button>
        </section>
    )
}

export default MaskingPreview
