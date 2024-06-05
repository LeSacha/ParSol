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
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateOutingDto = exports.CreateTutoringDto = exports.CreateCarpoolingDto = exports.CreateAdDto = void 0;
var class_validator_1 = require("class-validator");
var Ad_1 = require("../../entities/ads/Ad");
var Tutoring_1 = require("../../entities/ads/Tutoring");
var Outing_1 = require("../../entities/ads/Outing");
var CreateAdDto = /** @class */ (function () {
    function CreateAdDto() {
    }
    __decorate([
        (0, class_validator_1.IsString)(),
        (0, class_validator_1.IsNotEmpty)(),
        __metadata("design:type", String)
    ], CreateAdDto.prototype, "title", void 0);
    __decorate([
        (0, class_validator_1.IsEnum)(["ad", "carpooling", "outing", "tutoring", "lostItem", "findItem", "donatation", "miscellaneous"]),
        (0, class_validator_1.IsNotEmpty)(),
        __metadata("design:type", String)
    ], CreateAdDto.prototype, "type", void 0);
    __decorate([
        (0, class_validator_1.IsBoolean)(),
        (0, class_validator_1.IsNotEmpty)(),
        __metadata("design:type", Boolean)
    ], CreateAdDto.prototype, "is_available", void 0);
    __decorate([
        (0, class_validator_1.IsNumber)(),
        (0, class_validator_1.IsNotEmpty)(),
        __metadata("design:type", Number)
    ], CreateAdDto.prototype, "longitude", void 0);
    __decorate([
        (0, class_validator_1.IsNumber)(),
        (0, class_validator_1.IsNotEmpty)(),
        __metadata("design:type", Number)
    ], CreateAdDto.prototype, "latitude", void 0);
    __decorate([
        (0, class_validator_1.IsString)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.MinLength)(2, { message: "Minimum 2 caractères" }),
        __metadata("design:type", String)
    ], CreateAdDto.prototype, "city", void 0);
    __decorate([
        (0, class_validator_1.IsString)(),
        (0, class_validator_1.IsNotEmpty)(),
        (0, class_validator_1.MaxLength)(455),
        __metadata("design:type", String)
    ], CreateAdDto.prototype, "description", void 0);
    __decorate([
        (0, class_validator_1.IsString)(),
        __metadata("design:type", String)
    ], CreateAdDto.prototype, "picture", void 0);
    return CreateAdDto;
}());
exports.CreateAdDto = CreateAdDto;
var CreateCarpoolingDto = /** @class */ (function (_super) {
    __extends(CreateCarpoolingDto, _super);
    function CreateCarpoolingDto() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    __decorate([
        (0, class_validator_1.IsDateString)(),
        __metadata("design:type", String)
    ], CreateCarpoolingDto.prototype, "departure_time", void 0);
    __decorate([
        (0, class_validator_1.IsDateString)(),
        __metadata("design:type", String)
    ], CreateCarpoolingDto.prototype, "arrival_time", void 0);
    __decorate([
        (0, class_validator_1.IsString)(),
        __metadata("design:type", String)
    ], CreateCarpoolingDto.prototype, "departure_place", void 0);
    __decorate([
        (0, class_validator_1.IsLongitude)(),
        __metadata("design:type", Number)
    ], CreateCarpoolingDto.prototype, "departure_longitude", void 0);
    __decorate([
        (0, class_validator_1.IsLatitude)(),
        __metadata("design:type", Number)
    ], CreateCarpoolingDto.prototype, "departure_latitude", void 0);
    __decorate([
        (0, class_validator_1.IsString)(),
        __metadata("design:type", String)
    ], CreateCarpoolingDto.prototype, "arrival_place", void 0);
    __decorate([
        (0, class_validator_1.IsLongitude)(),
        __metadata("design:type", Number)
    ], CreateCarpoolingDto.prototype, "arrival_longitude", void 0);
    __decorate([
        (0, class_validator_1.IsLatitude)(),
        __metadata("design:type", Number)
    ], CreateCarpoolingDto.prototype, "arrival_latitude", void 0);
    __decorate([
        (0, class_validator_1.IsNumber)(),
        __metadata("design:type", Number)
    ], CreateCarpoolingDto.prototype, "space_available", void 0);
    __decorate([
        (0, class_validator_1.IsNumber)(),
        __metadata("design:type", Number)
    ], CreateCarpoolingDto.prototype, "userId", void 0);
    return CreateCarpoolingDto;
}(CreateAdDto));
exports.CreateCarpoolingDto = CreateCarpoolingDto;
var CreateTutoringDto = /** @class */ (function () {
    function CreateTutoringDto() {
    }
    __decorate([
        (0, class_validator_1.IsEnum)(["cp", "ce1", "ce2", "cm1", "cm2"]),
        (0, class_validator_1.IsNotEmpty)(),
        __metadata("design:type", String)
    ], CreateTutoringDto.prototype, "school_level", void 0);
    __decorate([
        (0, class_validator_1.IsString)(),
        (0, class_validator_1.IsNotEmpty)(),
        __metadata("design:type", String)
    ], CreateTutoringDto.prototype, "subject", void 0);
    return CreateTutoringDto;
}());
exports.CreateTutoringDto = CreateTutoringDto;
var CreateOutingDto = /** @class */ (function (_super) {
    __extends(CreateOutingDto, _super);
    function CreateOutingDto() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    __decorate([
        (0, class_validator_1.IsEnum)(["gratuit", "payant"]),
        (0, class_validator_1.IsNotEmpty)(),
        __metadata("design:type", String)
    ], CreateOutingDto.prototype, "price", void 0);
    __decorate([
        (0, class_validator_1.IsDateString)(),
        (0, class_validator_1.IsNotEmpty)(),
        __metadata("design:type", String)
    ], CreateOutingDto.prototype, "start", void 0);
    __decorate([
        (0, class_validator_1.IsDateString)(),
        (0, class_validator_1.IsNotEmpty)(),
        __metadata("design:type", Date)
    ], CreateOutingDto.prototype, "end", void 0);
    __decorate([
        (0, class_validator_1.IsEnum)(["primaire", "collège"]),
        (0, class_validator_1.IsNotEmpty)(),
        __metadata("design:type", String)
    ], CreateOutingDto.prototype, "schoolLevel", void 0);
    return CreateOutingDto;
}(CreateAdDto));
exports.CreateOutingDto = CreateOutingDto;
//# sourceMappingURL=createAdDto.js.map