
import type { RiskSummary } from '../../detection/riskClassifier'

type RiskSummaryCardProps = {
    summary: RiskSummary
}

function RiskSummaryCard({ summary }: RiskSummaryCardProps) {
    return (
        <section className="risk-summary">
            <div className="risk-summary-header">
                <h2>검사 결과 요약</h2>
                <span>총 {summary.total}건 탐지</span>
            </div>

            <div className="risk-summary-grid">
                <div className="risk-card risk-high">
                    <span className="risk-label">HIGH</span>
                    <strong>{summary.high}</strong>
                    <span>고위험</span>
                </div>

                <div className="risk-card risk-medium">
                    <span className="risk-label">MEDIUM</span>
                    <strong>{summary.medium}</strong>
                    <span>중위험</span>
                </div>

                <div className="risk-card risk-low">
                    <span className="risk-label">LOW</span>
                    <strong>{summary.low}</strong>
                    <span>저위험</span>
                </div>
            </div>
        </section>
    )
}

export default RiskSummaryCard
