import { Page } from '@playwright/test';

export async function clearBrowserState(page: Page) {
  await page.context().clearCookies();
  await page.evaluate(() => {
    localStorage.clear();
    sessionStorage.clear();
  });
}

export function generateRandomString(length: number): string {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

export function generateRandomEmail(): string {
  return `test_${generateRandomString(8)}@example.com`;
}

export function generateRandomPostalCode(): string {
  return Math.floor(10000 + Math.random() * 90000).toString();
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function parsePrice(priceString: string): number {
  return parseFloat(priceString.replace('$', ''));
}

export function sortArrayAscending(arr: string[]): string[] {
  return [...arr].sort((a, b) => a.localeCompare(b));
}

export function sortArrayDescending(arr: string[]): string[] {
  return [...arr].sort((a, b) => b.localeCompare(a));
}

export function sortNumbersAscending(arr: number[]): number[] {
  return [...arr].sort((a, b) => a - b);
}

export function sortNumbersDescending(arr: number[]): number[] {
  return [...arr].sort((a, b) => b - a);
}

export function calculateTax(subtotal: number, taxRate: number = 0.08): number {
  return Math.round(subtotal * taxRate * 100) / 100;
}

export function calculateTotal(subtotal: number, tax: number): number {
  return Math.round((subtotal + tax) * 100) / 100;
}

export async function waitForNetworkIdle(page: Page, timeout: number = 5000) {
  await page.waitForLoadState('networkidle', { timeout });
}

export function getTimestamp(): string {
  return new Date().toISOString().replace(/[:.]/g, '-');
}
