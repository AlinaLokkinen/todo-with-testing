import { test, expect } from "@playwright/test";


test('Nav renders', async({page}) => {

    await page.goto('http://localhost:5173');
    await expect(page.getByAltText('Navigaatio')).toBeVisible();
})

test('Links to pages are shown when Nav is clicked', async({page}) => {

    await page.goto('http://localhost:5173');
    await page.getByAltText('Navigaatio').click();
    await expect(page.getByRole('link', {name: 'Dashboard'})).toBeVisible();
})