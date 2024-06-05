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
exports.NoContentResponse = exports.CreatedResponse = exports.GetResponse = exports.HttpBaseResponse = void 0;
var HttpBaseResponse = /** @class */ (function () {
    function HttpBaseResponse(data, response, statusCode) {
        this.data = data;
        this.response = response;
        this.name = this.constructor.name;
        this.statusCode = statusCode;
        this.date = new Date().toISOString();
    }
    return HttpBaseResponse;
}());
exports.HttpBaseResponse = HttpBaseResponse;
var GetResponse = /** @class */ (function (_super) {
    __extends(GetResponse, _super);
    function GetResponse(data, message) {
        if (message === void 0) { message = "OK"; }
        return _super.call(this, data, message, 200) || this;
    }
    return GetResponse;
}(HttpBaseResponse));
exports.GetResponse = GetResponse;
var CreatedResponse = /** @class */ (function (_super) {
    __extends(CreatedResponse, _super);
    function CreatedResponse(data, message) {
        if (message === void 0) { message = "Created"; }
        return _super.call(this, data, message, 201) || this;
    }
    return CreatedResponse;
}(HttpBaseResponse));
exports.CreatedResponse = CreatedResponse;
var NoContentResponse = /** @class */ (function (_super) {
    __extends(NoContentResponse, _super);
    function NoContentResponse(data, message) {
        if (message === void 0) { message = "No content"; }
        return _super.call(this, data, message, 204) || this;
    }
    return NoContentResponse;
}(HttpBaseResponse));
exports.NoContentResponse = NoContentResponse;
//# sourceMappingURL=responses.js.map