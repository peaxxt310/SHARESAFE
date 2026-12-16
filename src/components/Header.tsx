import { useState } from 'react'

function Header() {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <header className="header">
            <div className="logo">
                <span className="logo-icon">S</span>
                <span>SHARESAFE</span>
            </div>

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}>
                메뉴
            </button>

            <nav className={`navigation ${isOpen ? 'open' : ''}`}>
                <a href="#" className="active">대시보드</a>
                <a href="#">검사 기록</a>
                <a href="#">설정</a>
            </nav>

            <div className="header-status">
                <span className="status-dot"></span>
                브라우저 내부 처리
            </div>
        </header>
    );
}

export default Header;