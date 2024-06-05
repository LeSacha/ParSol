"use strict";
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
exports.Carpooling = void 0;
var typeorm_1 = require("typeorm");
var Ad_1 = require("./Ad");
var Carpooling = /** @class */ (function () {
    function Carpooling() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)(),
        __metadata("design:type", Number)
    ], Carpooling.prototype, "id", void 0);
    __decorate([
        (0, typeorm_1.OneToOne)(function () { return Ad_1.Ad; }),
        (0, typeorm_1.JoinColumn)(),
        __metadata("design:type", Ad_1.Ad)
    ], Carpooling.prototype, "info_ad", void 0);
    __decorate([
        (0, typeorm_1.Column)(),
        __metadata("design:type", Number)
    ], Carpooling.prototype, "infoAdId", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "datetime" }),
        __metadata("design:type", Date)
    ], Carpooling.prototype, "departure_time", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "datetime" }),
        __metadata("design:type", Date)
    ], Carpooling.prototype, "arrival_time", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "longtext" }),
        __metadata("design:type", String)
    ], Carpooling.prototype, "departure_place", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "float" }),
        __metadata("design:type", Number)
    ], Carpooling.prototype, "departure_longitude", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "float" }),
        __metadata("design:type", Number)
    ], Carpooling.prototype, "departure_latitude", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "longtext" }),
        __metadata("design:type", String)
    ], Carpooling.prototype, "arrival_place", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "float" }),
        __metadata("design:type", Number)
    ], Carpooling.prototype, "arrival_longitude", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "float" }),
        __metadata("design:type", Number)
    ], Carpooling.prototype, "arrival_latitude", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "integer" }),
        __metadata("design:type", Number)
    ], Carpooling.prototype, "space_available", void 0);
    __decorate([
        (0, typeorm_1.CreateDateColumn)(),
        __metadata("design:type", Date)
    ], Carpooling.prototype, "created_at", void 0);
    __decorate([
        (0, typeorm_1.UpdateDateColumn)(),
        __metadata("design:type", Date)
    ], Carpooling.prototype, "updated_at", void 0);
    Carpooling = __decorate([
        (0, typeorm_1.Entity)()
    ], Carpooling);
    return Carpooling;
}());
exports.Carpooling = Carpooling;
//# sourceMappingURL=Carpooling.js.map