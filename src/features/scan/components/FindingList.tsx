
import { useMemo, useState } from 'react'
import type { DetectionResult, DetectionType, RiskLevel } from '../../detection/detectionTypes'

type FindingListProps = {
    detections: DetectionResult[]
    selectedIds: string[]
    onSelectionChange: (selectedIds: string[]) => void
}

const detectionLabels: Record<DetectionType, string> = {
    email: '이메일',
    phone: '전화번호',
    rrn: '주민등록번호',
    token: 'API 키 / 토큰',
}

const riskLabels: Record<RiskLevel, string> = {
    high: 'High',
    medium: 'Medium',
    low: 'Low',
}

function getLocation(location: DetectionResult['location']): string {
    switch (location.type) {
        case 'txt':
            return `TXT ${location.lineNumber}행`

        case 'csv':
            return `CSV ${location.row}행 ${location.column}열`

        case 'json':
            return `JSON ${location.path}`
    }
}

function FindingList({
    detections,
    selectedIds,
    onSelectionChange,
}: FindingListProps) {
    const [typeFilter, setTypeFilter] = useState('all')
    const [riskFilter, setRiskFilter] = useState('all')
    const [sortOrder, setSortOrder] = useState('high')

    const filteredDetections = useMemo(() => {
        const filtered = detections.filter((detection) => {
            const matchesType =
                typeFilter === 'all' || detection.type === typeFilter

            const matchesRisk =
                riskFilter === 'all' || detection.riskLevel === riskFilter

            return matchesType && matchesRisk
        })

        const riskOrder: Record<RiskLevel, number> = {
            high: 0,
            medium: 1,
            low: 2,
        }

        return [...filtered].sort((a, b) => {
            if (sortOrder === 'high') {
                return riskOrder[a.riskLevel] - riskOrder[b.riskLevel]
            }

            if (sortOrder === 'low') {
                return riskOrder[b.riskLevel] - riskOrder[a.riskLevel]
            }

            return a.location.type.localeCompare(b.location.type)
        })
    }, [detections, typeFilter, riskFilter, sortOrder])

    function toggleSelection(id: string) {
        const isSelected = selectedIds.includes(id)

        if (isSelected) {
            onSelectionChange(
                selectedIds.filter((selectedId) => selectedId !== id)
            )
        } else {
            onSelectionChange([...selectedIds, id])
        }
    }

    function toggleAllSelection() {
        const filteredIds = filteredDetections.map(
            (detection) => detection.id
        )

        const allSelected = filteredIds.every(
            (id) => selectedIds.includes(id)
        )

        if (allSelected) {
            onSelectionChange(
                selectedIds.filter((id) => !filteredIds.includes(id))
            )
        } else {
            onSelectionChange(
                [...new Set([...selectedIds, ...filteredIds])]
            )
        }
    }

    const allFilteredSelected =
        filteredDetections.length > 0 &&
        filteredDetections.every(
            (detection) => selectedIds.includes(detection.id)
        )

    return (
        <section className="finding-list">
            <div className="finding-header">
                <div>
                    <h2>탐지 결과</h2>
                    <p>민감정보가 탐지된 항목을 확인하고 마스킹할 항목을 선택하세요.</p>
                </div>

                <span>{filteredDetections.length}건 표시</span>
            </div>

            <div className="finding-filters">
                <select
                    value={typeFilter}
                    onChange={(event) => setTypeFilter(event.target.value)}
                >
                    <option value="all">전체 유형</option>
                    <option value="email">이메일</option>
                    <option value="phone">전화번호</option>
                    <option value="rrn">주민등록번호</option>
                    <option value="token">API 키 / 토큰</option>
                </select>

                <select
                    value={riskFilter}
                    onChange={(event) => setRiskFilter(event.target.value)}
                >
                    <option value="all">전체 위험도</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                </select>

                <select
                    value={sortOrder}
                    onChange={(event) => setSortOrder(event.target.value)}
                >
                    <option value="high">높은 위험도순</option>
                    <option value="low">낮은 위험도순</option>
                    <option value="location">위치 유형순</option>
                </select>
            </div>

            <div className="finding-selection">
                <label>
                    <input
                        type="checkbox"
                        checked={allFilteredSelected}
                        onChange={toggleAllSelection}
                        disabled={filteredDetections.length === 0}
                    />
                    현재 표시된 항목 전체 선택
                </label>

                <span>
                    {selectedIds.length}개 항목 선택됨
                </span>
            </div>

            {filteredDetections.length === 0 ? (
                <div className="finding-empty">
                    <p>조건에 맞는 탐지 결과가 없습니다.</p>
                </div>
            ) : (
                <div className="finding-items">
                    {filteredDetections.map((detection) => (
                        <article
                            className="finding-item"
                            key={detection.id}
                        >
                            <div className="finding-item-header">
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={selectedIds.includes(detection.id)}
                                        onChange={() => toggleSelection(detection.id)}
                                    />
                                    <strong>
                                        {detectionLabels[detection.type]}
                                    </strong>
                                </label>

                                <span className={`risk-badge risk-badge-${detection.riskLevel}`}>
                                    {riskLabels[detection.riskLevel]}
                                </span>
                            </div>

                            <p className="finding-preview">
                                {detection.preview}
                            </p>

                            <span className="finding-location">
                                탐지 위치: {getLocation(detection.location)}
                            </span>
                        </article>
                    ))}
                </div>
            )}
        </section>
    )
}

export default FindingList
