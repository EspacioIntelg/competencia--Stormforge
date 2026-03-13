"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
const RegisterPage_1 = require("../pages/RegisterPage");
const LoginPage_1 = require("../pages/LoginPage");
const dataHelper_1 = require("../utils/dataHelper");
(0, test_1.test)('Happy Path - Registrar, Login y Logout en Stormforge', async ({ page }) => {
    const registerPage = new RegisterPage_1.RegisterPage(page);
    const loginPage = new LoginPage_1.LoginPage(page);
    const email = (0, dataHelper_1.randomEmail)();
    const username = (0, dataHelper_1.randomUsername)();
    const password = 'Password123';
    // Registro
    await registerPage.goToRegister();
    await registerPage.fillForm(username, email, password);
    await registerPage.submit();
    // Validar confirmación
    await (0, test_1.expect)(page.locator('text=Account created')).toBeVisible();
    // Logout
    await page.click('text=Logout');
    await (0, test_1.expect)(page.locator('text=Login')).toBeVisible();
    // Login
    await loginPage.goToLogin();
    await loginPage.login(username, password);
    // Validar login exitoso
    await (0, test_1.expect)(page.locator('text=My Account')).toBeVisible();
});
