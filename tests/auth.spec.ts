import { test, expect } from '../src/fixtures/saucedemo-fixtures';
import { TestUsers, ErrorMessages, URLs, URLPatterns } from '../src/data/general-data';

test.describe('Authentication Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('Should login successfully with standard_user', { tag: ['@login', '@regression', '@smoke'] }, async ({ loginPage, page }) => {
    await loginPage.login(TestUsers.standardUser.username, TestUsers.standardUser.password);
    await expect(page).toHaveURL(URLPatterns.inventory);
  });

  test('Should show error for locked_out_user', { tag: ['@login', '@regression'] }, async ({ loginPage }) => {
    await loginPage.login(TestUsers.lockedOutUser.username, TestUsers.lockedOutUser.password);
    expect(await loginPage.getErrorMessage()).toBe(ErrorMessages.lockedOut);
  });

  test('Should show error for invalid credentials', { tag: ['@login', '@regression'] }, async ({ loginPage }) => {
    await loginPage.login(TestUsers.invalidUser.username, TestUsers.invalidUser.password);
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBe(ErrorMessages.invalidCredentials);
  });

  test('Should validate required fields', { tag: ['@login', '@regression'] }, async ({ loginPage }) => {
    // Empty username
    await loginPage.login('', TestUsers.standardUser.password);
    expect(await loginPage.getErrorMessage()).toBe(ErrorMessages.usernameRequired);
    
    // Empty password
    await loginPage.clearInputs();
    await loginPage.login(TestUsers.standardUser.username, '');
    expect(await loginPage.getErrorMessage()).toBe(ErrorMessages.passwordRequired);
  });

});
