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
exports.Parent = void 0;
var typeorm_1 = require("typeorm");
var User_1 = require("../User");
var Parenthaschild_1 = require("../Parenthaschild");
var Parent = /** @class */ (function () {
    function Parent() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)(),
        __metadata("design:type", Number)
    ], Parent.prototype, "id", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 90 }),
        __metadata("design:type", String)
    ], Parent.prototype, "firstname", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 90 }),
        __metadata("design:type", String)
    ], Parent.prototype, "lastname", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 90 }),
        __metadata("design:type", String)
    ], Parent.prototype, "picture", void 0);
    __decorate([
        (0, typeorm_1.CreateDateColumn)(),
        __metadata("design:type", Date)
    ], Parent.prototype, "created_at", void 0);
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ nullable: true }),
        __metadata("design:type", Date)
    ], Parent.prototype, "updated_at", void 0);
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return Parenthaschild_1.Parenthaschild; }, function (parenthaschild) { return parenthaschild.parent; }),
        __metadata("design:type", Parenthaschild_1.Parenthaschild)
    ], Parent.prototype, "parenthaschild", void 0);
    __decorate([
        (0, typeorm_1.OneToOne)(function () { return User_1.User; }, function (user) { return user.info_parent; }),
        (0, typeorm_1.JoinColumn)(),
        __metadata("design:type", User_1.User)
    ], Parent.prototype, "user", void 0);
    __decorate([
        (0, typeorm_1.Column)(),
        __metadata("design:type", Number)
    ], Parent.prototype, "userId", void 0);
    Parent = __decorate([
        (0, typeorm_1.Entity)()
    ], Parent);
    return Parent;
}());
exports.Parent = Parent;
//# sourceMappingURL=Parent.js.map