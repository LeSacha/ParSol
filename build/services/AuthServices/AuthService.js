"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
var jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
var AuthService = /** @class */ (function () {
    function AuthService() {
    }
    AuthService.prototype.createToken = function (data, secret, expiration_date) {
        return jsonwebtoken_1.default.sign(data, secret, { expiresIn: expiration_date });
    };
    return AuthService;
}());
exports.AuthService = AuthService;
//# sourceMappingURL=AuthService.js.map