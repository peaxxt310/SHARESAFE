
import { test, expect } from '@playwright/test'

test.describe('SHARESAFE 메인 화면', () => {
    test('메인 화면이 정상적으로 표시된다', async ({ page }) => {
        await page.goto('/')

        // 서비스 제목 확인
        await expect(
            page.getByRole('heading', { level: 1 })
        ).toContainText('SHARESAFE')

        // 파일 업로드 안내 문구 확인
        await expect(
            page.getByRole('heading', {
                name: '검사할 파일을 선택하세요',
            })
        ).toBeVisible()

        // 파일 선택 버튼 확인
        await expect(
            page.getByRole('button', { name: '파일 선택하기' })
        ).toBeVisible()

        // 지원 파일 형식 확인
        await expect(
            page.getByText('지원 형식: CSV · TXT · JSON')
        ).toBeVisible()
    })
})
