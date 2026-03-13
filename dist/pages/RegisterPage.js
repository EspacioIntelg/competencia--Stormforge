"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegisterPage = void 0;
class RegisterPage {
    page;
    constructor(page) {
        this.page = page;
    }
    async goToRegister() {
        // Navegar a la página principal
        await this.page.goto('https://stormforge.gg/en', { waitUntil: 'domcontentloaded' });
        // Captura automática para depuración (opcional)
        await this.page.screenshot({ path: 'afterGoto.png' });
        // Click forzado en el botón Register del header
        await this.page.locator('a.menu-header-register').click({ force: true });
        // Esperar a que aparezca el formulario del modal
        await this.page.waitForSelector('form', { timeout: 15000 });
    }
    async fillForm(username, email, password) {
        // Campos dentro del modal de registro
        await this.page.fill('input[name="email"]', email);
        await this.page.fill('input[name="username"]', username);
        await this.page.fill('input[name="password"]', password);
        await this.page.fill('input[name="password_confirmation"]', password);
        // Aceptar términos (ajusta si hay más de un checkbox)
        await this.page.check('input[type="checkbox"]');
    }
    async submit() {
        // Botón para crear la cuenta
        await this.page.click('button:has-text("Create account")');
    }
}
exports.RegisterPage = RegisterPage;
