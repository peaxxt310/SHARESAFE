
import { test, expect } from '@playwright/test'

test.describe('SHARESAFE 파일 검사', () => {
    test('TXT 파일 업로드 후 민감정보 탐지 결과가 표시된다', async ({ page }) => {
        await page.goto('/')

        await page.locator('input[type="file"]').setInputFiles(
            'e2e/fixtures/test-data.txt'
        )

        const summary = page.locator('.risk-summary')

        await expect(summary).toBeVisible()
        await expect(summary).toContainText('총 2건 탐지')
        await expect(summary.locator('.risk-medium strong')).toHaveText('2')

        const findings = page.locator('.finding-list')

        await expect(findings).toBeVisible()
        await expect(findings).toContainText('이메일')
        await expect(findings).toContainText('전화번호')
        await expect(findings).toContainText('2건 표시')
    })

    test('민감정보 선택 후 마스킹 파일을 다운로드한다', async ({ page }) => {
        await page.goto('/')

        await page.locator('input[type="file"]').setInputFiles(
            'e2e/fixtures/test-data.txt'
        )

        await expect(page.locator('.masking-result')).toBeVisible()

        const emailFinding = page
            .locator('.finding-item')
            .filter({ hasText: '이메일' })

        await emailFinding.locator('input[type="checkbox"]').check()

        await expect(
            page.locator('.masking-result-header')
        ).toContainText('선택한 1개 항목')

        const previewItems = page.locator('.masking-preview-item')

        await expect(previewItems.nth(0)).toContainText('customer@example.com')
        await expect(previewItems.nth(1)).toContainText('c******r@example.com')

        const downloadPromise = page.waitForEvent('download')

        await page.getByRole('button', {
            name: '마스킹 파일 다운로드',
        }).click()

        const download = await downloadPromise

        expect(download.suggestedFilename()).toBe('test-data_masked.txt')
    })

    test('CSV 파일 업로드 후 민감정보 탐지 결과가 표시된다', async ({ page }) => {
        await page.goto('/')

        await page.locator('input[type="file"]').setInputFiles(
            'e2e/fixtures/test-data.csv'
        )

        const summary = page.locator('.risk-summary')

        await expect(summary).toBeVisible()
        await expect(summary).toContainText('총 4건 탐지')

        const findings = page.locator('.finding-list')

        await expect(findings).toContainText('이메일')
        await expect(findings).toContainText('전화번호')
        await expect(findings).toContainText('CSV 2행')
        await expect(findings).toContainText('CSV 3행')
    })

    test('JSON 파일 업로드 후 민감정보 탐지 결과가 표시된다', async ({ page }) => {
        await page.goto('/')

        await page.locator('input[type="file"]').setInputFiles(
            'e2e/fixtures/test-data.json'
        )

        const summary = page.locator('.risk-summary')

        await expect(summary).toBeVisible()
        await expect(summary).toContainText('총 4건 탐지')

        const findings = page.locator('.finding-list')

        await expect(findings).toContainText('이메일')
        await expect(findings).toContainText('전화번호')
        await expect(findings).toContainText('JSON $.users[0].email')
        await expect(findings).toContainText('JSON $.users[1].email')
    })


    test('지원하지 않는 파일 형식을 거부한다', async ({ page }) => {
        await page.goto('/')

        await page.locator('input[type="file"]').setInputFiles(
            'e2e/fixtures/unsupported.xlsx'
        )

        await expect(page.locator('.error-message')).toHaveText(
            '지원하지 않는 파일 형식입니다.'
        )
    })

    test('빈 파일 업로드를 거부한다', async ({ page }) => {
        await page.goto('/')

        await page.locator('input[type="file"]').setInputFiles(
            'e2e/fixtures/empty.txt'
        )

        await expect(page.locator('.error-message')).toHaveText(
            '빈 파일은 업로드할 수 없습니다.'
        )
    })

    test('10MB를 초과하는 파일 업로드를 거부한다', async ({ page }) => {
        await page.goto('/')

        await page.locator('input[type="file"]').setInputFiles(
            'e2e/fixtures/oversized.txt'
        )

        await expect(page.locator('.error-message')).toHaveText(
            '파일 크기는 10MB를 초과할 수 없습니다.'
        )
    })

    test('민감정보가 없는 파일은 탐지 결과 0건으로 표시된다', async ({ page }) => {
        await page.goto('/')

        await page.locator('input[type="file"]').setInputFiles(
            'e2e/fixtures/clean-data.txt'
        )

        await expect(page.locator('.risk-summary')).toBeVisible()
        await expect(page.locator('.risk-summary')).toContainText('총 0건 탐지')
        await expect(page.locator('.finding-list')).toContainText(
            '조건에 맞는 탐지 결과가 없습니다.'
        )
    })

})
