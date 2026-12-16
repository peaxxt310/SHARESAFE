import FileUpload from '../components/FileUpload'

function DashboardPage() {
    return (
        <main className="main">
            <section className="intro">
                <span className="eyebrow">PRIVACY INSPECTION TOOL</span>
                <h1>
                    안전한 데이터 공유의 시작,
                    <br />
                    <span>SHARESAFE</span>
                </h1>
                <p>
                    파일 속 민감정보를 찾아내고,
                    <br />
                    안전하게 마스킹한 뒤 공유하세요.
                </p>
            </section>

            <FileUpload />


        </main>

    )
}

export default DashboardPage