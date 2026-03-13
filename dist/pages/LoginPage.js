"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginPage = void 0;
class LoginPage {
    page;
    constructor(page) {
        this.page = page;
    }
    async goToLogin() {
        await this.page.goto('https://stormforge.gg/en');
        await this.page.click('text=Login');
    }
    async login(username, password) {
        await this.page.fill('input[name="username"]', username);
        await this.page.fill('input[name="password"]', password);
        await this.page.click('button[type="submit"]');
    }
}
exports.LoginPage = LoginPage;
