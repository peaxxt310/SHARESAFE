
import { test, expect } from '@playwright/test'

const viewports = [
    { name: 'Desktop', width: 1440, height: 900 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Mobile', width: 375, height: 812 },
    { name: 'Small Mobile', width: 320, height: 640 },
]

for (const viewport of viewports) {
    test(`${viewport.name} 화면에서 레이아웃이 정상적으로 표시된다`, async ({ page }) => {
        await page.setViewportSize({
            width: viewport.width,
            height: viewport.height,
        })

        await page.goto('/')

        await expect(
            page.getByRole('heading', { name: '검사할 파일을 선택하세요' })
        ).toBeVisible()

        await expect(
            page.getByRole('button', { name: '파일 선택하기' })
        ).toBeVisible()

        const dimensions = await page.evaluate(() => ({
            documentWidth: document.documentElement.scrollWidth,
            viewportWidth: document.documentElement.clientWidth,
        }))

        expect(
            dimensions.documentWidth,
            `${viewport.name} 화면에서 가로 스크롤이 발생했습니다.`
        ).toBeLessThanOrEqual(dimensions.viewportWidth)
    })
}
