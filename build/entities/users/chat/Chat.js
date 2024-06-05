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
exports.Chat = void 0;
var typeorm_1 = require("typeorm");
var Message_1 = require("./Message");
var UserHasChat_1 = require("./UserHasChat");
var Chat = /** @class */ (function () {
    function Chat() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)(),
        __metadata("design:type", Number)
    ], Chat.prototype, "id", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 75 }),
        __metadata("design:type", String)
    ], Chat.prototype, "name", void 0);
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return UserHasChat_1.UserHasChat; }, function (userhaschat) { return userhaschat.chat; }),
        __metadata("design:type", Array)
    ], Chat.prototype, "users", void 0);
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return Message_1.Message; }, function (message) { return message.chat; }),
        __metadata("design:type", Array)
    ], Chat.prototype, "messages", void 0);
    __decorate([
        (0, typeorm_1.CreateDateColumn)(),
        __metadata("design:type", Date)
    ], Chat.prototype, "created_at", void 0);
    __decorate([
        (0, typeorm_1.UpdateDateColumn)({ nullable: true }),
        __metadata("design:type", Date)
    ], Chat.prototype, "updated_at", void 0);
    Chat = __decorate([
        (0, typeorm_1.Entity)()
    ], Chat);
    return Chat;
}());
exports.Chat = Chat;
//# sourceMappingURL=Chat.js.map