"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotFoundError = exports.MethodNotAllowedError = exports.ForbiddenError = exports.UnauthorizedError = exports.BadRequestError = exports.HttpBaseError = void 0;
var HttpBaseError = /** @class */ (function () {
    function HttpBaseError(error, statusCode) {
        if (statusCode === void 0) { statusCode = 500; }
        this.error = error;
        this.name = this.constructor.name;
        this.statusCode = statusCode;
    }
    return HttpBaseError;
}());
exports.HttpBaseError = HttpBaseError;
var BadRequestError = /** @class */ (function (_super) {
    __extends(BadRequestError, _super);
    function BadRequestError(message) {
        if (message === void 0) { message = "Bad Request"; }
        return _super.call(this, message, 400) || this;
    }
    return BadRequestError;
}(HttpBaseError));
exports.BadRequestError = BadRequestError;
var UnauthorizedError = /** @class */ (function (_super) {
    __extends(UnauthorizedError, _super);
    function UnauthorizedError(message) {
        if (message === void 0) { message = "Unauthorized"; }
        return _super.call(this, message, 401) || this;
    }
    return UnauthorizedError;
}(HttpBaseError));
exports.UnauthorizedError = UnauthorizedError;
var ForbiddenError = /** @class */ (function (_super) {
    __extends(ForbiddenError, _super);
    function ForbiddenError(message) {
        if (message === void 0) { message = "Forbidden"; }
        return _super.call(this, message, 403) || this;
    }
    return ForbiddenError;
}(HttpBaseError));
exports.ForbiddenError = ForbiddenError;
var MethodNotAllowedError = /** @class */ (function (_super) {
    __extends(MethodNotAllowedError, _super);
    function MethodNotAllowedError() {
        return _super.call(this, "Method Not Allowed", 405) || this;
    }
    return MethodNotAllowedError;
}(HttpBaseError));
exports.MethodNotAllowedError = MethodNotAllowedError;
var NotFoundError = /** @class */ (function (_super) {
    __extends(NotFoundError, _super);
    function NotFoundError(entityName) {
        return _super.call(this, entityName, 404) || this;
    }
    return NotFoundError;
}(HttpBaseError));
exports.NotFoundError = NotFoundError;
//# sourceMappingURL=errors.js.map