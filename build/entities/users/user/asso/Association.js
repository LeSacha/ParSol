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
exports.Association = void 0;
var typeorm_1 = require("typeorm");
var User_1 = require("../User");
var School_1 = require("../../../others/School");
var Association = /** @class */ (function () {
    function Association() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)(),
        __metadata("design:type", Number)
    ], Association.prototype, "id", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 90 }),
        __metadata("design:type", String)
    ], Association.prototype, "name", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 90 }),
        __metadata("design:type", String)
    ], Association.prototype, "picture", void 0);
    __decorate([
        (0, typeorm_1.OneToOne)(function () { return User_1.User; }),
        (0, typeorm_1.JoinColumn)(),
        __metadata("design:type", User_1.User)
    ], Association.prototype, "user", void 0);
    __decorate([
        (0, typeorm_1.OneToOne)(function () { return School_1.School; }),
        __metadata("design:type", School_1.School)
    ], Association.prototype, "school", void 0);
    __decorate([
        (0, typeorm_1.CreateDateColumn)(),
        __metadata("design:type", Date)
    ], Association.prototype, "created_at", void 0);
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ nullable: true }),
        __metadata("design:type", Date)
    ], Association.prototype, "updated_at", void 0);
    __decorate([
        (0, typeorm_1.Column)(),
        __metadata("design:type", Number)
    ], Association.prototype, "userId", void 0);
    Association = __decorate([
        (0, typeorm_1.Entity)()
    ], Association);
    return Association;
}());
exports.Association = Association;
//# sourceMappingURL=Association.js.map