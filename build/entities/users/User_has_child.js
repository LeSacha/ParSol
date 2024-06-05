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
exports.User_has_child = void 0;
var typeorm_1 = require("typeorm");
var Child_1 = require("./user/parent/Child");
var User_1 = require("./user/User");
var User_has_child = /** @class */ (function () {
    function User_has_child() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)(),
        __metadata("design:type", Number)
    ], User_has_child.prototype, "id", void 0);
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return Child_1.Child; }, function (child) { return child.id; }),
        __metadata("design:type", Child_1.Child)
    ], User_has_child.prototype, "child", void 0);
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return User_1.User; }, function (user) { return user.id; }),
        __metadata("design:type", User_1.User)
    ], User_has_child.prototype, "user", void 0);
    __decorate([
        (0, typeorm_1.CreateDateColumn)(),
        __metadata("design:type", Date)
    ], User_has_child.prototype, "created_at", void 0);
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ nullable: true }),
        __metadata("design:type", Date)
    ], User_has_child.prototype, "updated_at", void 0);
    User_has_child = __decorate([
        (0, typeorm_1.Entity)()
    ], User_has_child);
    return User_has_child;
}());
exports.User_has_child = User_has_child;
//# sourceMappingURL=User_has_child.js.map