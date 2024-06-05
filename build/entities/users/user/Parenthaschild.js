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
exports.Parenthaschild = void 0;
var typeorm_1 = require("typeorm");
var Child_1 = require("./parent/Child");
var Parent_1 = require("./parent/Parent");
var Parenthaschild = /** @class */ (function () {
    function Parenthaschild() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)(),
        __metadata("design:type", Number)
    ], Parenthaschild.prototype, "id", void 0);
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return Parent_1.Parent; }, function (parent) { return parent.id; }, { onDelete: "CASCADE" }),
        (0, typeorm_1.JoinColumn)(),
        __metadata("design:type", Parent_1.Parent)
    ], Parenthaschild.prototype, "parent", void 0);
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return Child_1.Child; }, function (child) { return child.id; }),
        (0, typeorm_1.JoinColumn)(),
        __metadata("design:type", Child_1.Child)
    ], Parenthaschild.prototype, "child", void 0);
    __decorate([
        (0, typeorm_1.CreateDateColumn)(),
        __metadata("design:type", Date)
    ], Parenthaschild.prototype, "created_at", void 0);
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ nullable: true }),
        __metadata("design:type", Date)
    ], Parenthaschild.prototype, "updated_at", void 0);
    Parenthaschild = __decorate([
        (0, typeorm_1.Entity)()
    ], Parenthaschild);
    return Parenthaschild;
}());
exports.Parenthaschild = Parenthaschild;
//# sourceMappingURL=Parenthaschild.js.map