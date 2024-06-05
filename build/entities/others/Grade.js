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
exports.Grade = exports.Schoolgrade = void 0;
var typeorm_1 = require("typeorm");
var School_1 = require("./School");
var Child_1 = require("../users/user/parent/Child");
var Schoolgrade;
(function (Schoolgrade) {
    Schoolgrade["cp"] = "CP";
    Schoolgrade["ce1"] = "CE1";
    Schoolgrade["ce2"] = "CE2";
    Schoolgrade["cm1"] = "CM1";
    Schoolgrade["cm2"] = "CM2";
    Schoolgrade["six"] = "6eme";
    Schoolgrade["five"] = "5eme";
    Schoolgrade["four"] = "4eme";
    Schoolgrade["three"] = "3eme";
})(Schoolgrade || (exports.Schoolgrade = Schoolgrade = {}));
var Grade = /** @class */ (function () {
    function Grade() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)(),
        __metadata("design:type", Number)
    ], Grade.prototype, "id", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "enum", enum: Schoolgrade }),
        __metadata("design:type", String)
    ], Grade.prototype, "grade", void 0);
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return School_1.School; }, function (school) { return school.grade; }),
        __metadata("design:type", School_1.School)
    ], Grade.prototype, "school", void 0);
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return Child_1.Child; }, function (child) { return child.grade; }),
        __metadata("design:type", Array)
    ], Grade.prototype, "childs", void 0);
    __decorate([
        (0, typeorm_1.CreateDateColumn)(),
        __metadata("design:type", Date)
    ], Grade.prototype, "created_at", void 0);
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ nullable: true }),
        __metadata("design:type", Date)
    ], Grade.prototype, "updated_at", void 0);
    Grade = __decorate([
        (0, typeorm_1.Entity)()
    ], Grade);
    return Grade;
}());
exports.Grade = Grade;
//# sourceMappingURL=Grade.js.map