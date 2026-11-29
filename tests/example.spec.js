const { test, describe, expect, beforeEach } = require('@playwright/test')

describe('Pokedex', () => {
  test('front page can be opened', async ({ page }) => {
    await page.goto('')
    await expect(page.getByText('ivysaur')).toBeVisible()
    await expect(page.getByText('Pokémon and Pokémon character names are trademarks of Nintendo.')).toBeVisible()
  })

  test('click should work and navigate to the correct page', async ({ page }) => {
    await page.goto('')
    await page.getByText('charmeleon').click()
    await expect(page.getByText('solar power')).toBeVisible()
  })
})
