"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.randomEmail = randomEmail;
exports.randomUsername = randomUsername;
function randomEmail() {
    return `user_${Date.now()}@test.com`;
}
function randomUsername() {
    return `user_${Date.now()}`;
}
