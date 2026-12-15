
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <span className="logo-icon">S</span>
          <span>SHARESAFE</span>
        </div>

        <nav className="navigation">
          <a href="#" className="active">대시보드</a>
          <a href="#">검사 기록</a>
          <a href="#">설정</a>
        </nav>

        <div className="header-status">
          <span className="status-dot"></span>
          브라우저 내부 처리
        </div>
      </header>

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

        <section className="security-notice">
          <span>🔒</span>
          <div>
            <strong>파일은 외부 서버로 전송되지 않습니다.</strong>
            <p>모든 파일 검사는 사용자의 브라우저 내부에서 처리됩니다.</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 SHARESAFE</span>
        <span>Privacy-first file inspection</span>
      </footer>
    </div>
  )
}

export default App
