// @ts-check
import { test, expect } from '@playwright/test';

const CAT_PREFIX_IMAGE_URL = 'https://cataas.com/'
const LOCALHOST_URL = 'http://localhost:5173/'

test('app show image', async ({ page }) => {
  await page.goto(LOCALHOST_URL);

  const image = await page.getByRole('img')
  const imageSrc = await image.getAttribute('src')

  expect(imageSrc?.startsWith(CAT_PREFIX_IMAGE_URL)).toBeTruthy()
});

