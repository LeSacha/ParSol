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
exports.School = void 0;
var typeorm_1 = require("typeorm");
var Grade_1 = require("./Grade");
var Association_1 = require("../users/user/asso/Association");
var School = /** @class */ (function () {
    function School() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)(),
        __metadata("design:type", Number)
    ], School.prototype, "id", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 90 }),
        __metadata("design:type", String)
    ], School.prototype, "name", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "integer" }),
        __metadata("design:type", Number)
    ], School.prototype, "zip_code", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 90 }),
        __metadata("design:type", String)
    ], School.prototype, "city", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 90 }),
        __metadata("design:type", String)
    ], School.prototype, "code", void 0);
    __decorate([
        (0, typeorm_1.OneToOne)(function () { return Association_1.Association; }, { cascade: true, }),
        (0, typeorm_1.JoinColumn)(),
        __metadata("design:type", Association_1.Association)
    ], School.prototype, "asso", void 0);
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return Grade_1.Grade; }, function (grade) { return grade.school; }, {
            cascade: true,
        }),
        (0, typeorm_1.JoinTable)(),
        __metadata("design:type", Grade_1.Grade)
    ], School.prototype, "grade", void 0);
    __decorate([
        (0, typeorm_1.CreateDateColumn)(),
        __metadata("design:type", Date)
    ], School.prototype, "created_at", void 0);
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ nullable: true }),
        __metadata("design:type", Date)
    ], School.prototype, "updated_at", void 0);
    School = __decorate([
        (0, typeorm_1.Entity)()
    ], School);
    return School;
}());
exports.School = School;
//# sourceMappingURL=School.js.map