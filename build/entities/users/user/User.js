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
exports.User = exports.Role = void 0;
var typeorm_1 = require("typeorm");
var Association_1 = require("./asso/Association");
var Parent_1 = require("./parent/Parent");
var Message_1 = require("../chat/Message");
var UserHasChat_1 = require("../chat/UserHasChat");
var Comment_1 = require("../../others/Comment");
var Ad_1 = require("../../ads/Ad");
var Role;
(function (Role) {
    Role["PARENT"] = "parent";
    Role["ASSOCIATION"] = "association";
})(Role || (exports.Role = Role = {}));
var User = /** @class */ (function () {
    function User() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)(),
        __metadata("design:type", Number)
    ], User.prototype, "id", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 90, unique: true }),
        __metadata("design:type", String)
    ], User.prototype, "email", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 70 }),
        __metadata("design:type", String)
    ], User.prototype, "password", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "enum", enum: Role }),
        __metadata("design:type", String)
    ], User.prototype, "role", void 0);
    __decorate([
        (0, typeorm_1.OneToOne)(function () { return Association_1.Association; }, function (asso) { return asso.user; }),
        __metadata("design:type", Association_1.Association)
    ], User.prototype, "info_asso", void 0);
    __decorate([
        (0, typeorm_1.OneToOne)(function () { return Parent_1.Parent; }, { onDelete: 'CASCADE', }),
        __metadata("design:type", Parent_1.Parent)
    ], User.prototype, "info_parent", void 0);
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return Message_1.Message; }, function (message) { return message.chat; }),
        __metadata("design:type", Array)
    ], User.prototype, "messages", void 0);
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return Ad_1.Ad; }, function (ad) { return ad.user; }),
        __metadata("design:type", Array)
    ], User.prototype, "ad", void 0);
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return UserHasChat_1.UserHasChat; }, function (userhaschat) { return userhaschat.user; }),
        __metadata("design:type", Array)
    ], User.prototype, "chats", void 0);
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return Comment_1.Comment; }, function (comment) { return comment.user; }),
        __metadata("design:type", Array)
    ], User.prototype, "comments", void 0);
    __decorate([
        (0, typeorm_1.CreateDateColumn)(),
        __metadata("design:type", Date)
    ], User.prototype, "created_at", void 0);
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ nullable: true }),
        __metadata("design:type", Date)
    ], User.prototype, "updated_at", void 0);
    User = __decorate([
        (0, typeorm_1.Entity)()
    ], User);
    return User;
}());
exports.User = User;
//# sourceMappingURL=User.js.map