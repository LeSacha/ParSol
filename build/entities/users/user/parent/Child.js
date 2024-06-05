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
exports.Child = void 0;
var typeorm_1 = require("typeorm");
var Grade_1 = require("../../../others/Grade");
var Parenthaschild_1 = require("../Parenthaschild");
var Child = /** @class */ (function () {
    function Child() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)(),
        __metadata("design:type", Number)
    ], Child.prototype, "id", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 90 }),
        __metadata("design:type", String)
    ], Child.prototype, "firstname", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 90 }),
        __metadata("design:type", String)
    ], Child.prototype, "lastname", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "date" }),
        __metadata("design:type", Date)
    ], Child.prototype, "dateofbirth", void 0);
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return Grade_1.Grade; }, function (grade) { return grade.id; }),
        __metadata("design:type", Grade_1.Grade)
    ], Child.prototype, "grade", void 0);
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return Parenthaschild_1.Parenthaschild; }, function (parenthaschild) { return parenthaschild.child; }),
        __metadata("design:type", Parenthaschild_1.Parenthaschild)
    ], Child.prototype, "parenthaschild", void 0);
    __decorate([
        (0, typeorm_1.CreateDateColumn)(),
        __metadata("design:type", Date)
    ], Child.prototype, "created_at", void 0);
    __decorate([
        (0, typeorm_1.UpdateDateColumn)(),
        __metadata("design:type", Date)
    ], Child.prototype, "updated_at", void 0);
    Child = __decorate([
        (0, typeorm_1.Entity)()
    ], Child);
    return Child;
}());
exports.Child = Child;
//# sourceMappingURL=Child.js.map