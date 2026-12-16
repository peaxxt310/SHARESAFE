function FileUpload() {
    return (
        <section className="upload-section">
            <div className="upload-icon">↑</div>
            <h2>검사할 파일을 선택하세요</h2>
            <p>파일을 이곳에 끌어다 놓거나 파일 선택 버튼을 눌러주세요.</p>

            <button type="button" className="upload-button">
                파일 선택하기
            </button>

            <span className="file-types">
                지원 형식: CSV · TXT · JSON
            </span>
        </section>
    )
}

export default FileUpload