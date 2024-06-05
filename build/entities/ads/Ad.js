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
exports.Ad = exports.adType = void 0;
var adType;
(function (adType) {
    adType["ad"] = "ad";
    adType["carpooling"] = "carpooling";
    adType["outing"] = "outing";
    adType["tutoring"] = "tutoring";
    adType["lostItem"] = "lostItem";
    adType["findItem"] = "findItem";
    adType["donatation"] = "donatation";
    adType["miscellaneous"] = "miscellaneous";
})(adType || (exports.adType = adType = {}));
var typeorm_1 = require("typeorm");
var Carpooling_1 = require("./Carpooling");
var Outing_1 = require("./Outing");
var Tutoring_1 = require("./Tutoring");
var Comment_1 = require("../others/Comment");
var User_1 = require("../users/user/User");
// import { User } from "../users/user/parent/Parent";
var Ad = /** @class */ (function () {
    function Ad() {
    }
    __decorate([
        (0, typeorm_1.PrimaryGeneratedColumn)(),
        __metadata("design:type", Number)
    ], Ad.prototype, "id", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 75 }),
        __metadata("design:type", String)
    ], Ad.prototype, "title", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 75 }),
        __metadata("design:type", String)
    ], Ad.prototype, "type", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "boolean" }),
        __metadata("design:type", Boolean)
    ], Ad.prototype, "is_available", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "float" }),
        __metadata("design:type", Number)
    ], Ad.prototype, "longitude", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "float" }),
        __metadata("design:type", Number)
    ], Ad.prototype, "latitude", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 75 }),
        __metadata("design:type", String)
    ], Ad.prototype, "city", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "longtext" }),
        __metadata("design:type", String)
    ], Ad.prototype, "description", void 0);
    __decorate([
        (0, typeorm_1.Column)({ type: "varchar", length: 175 }),
        __metadata("design:type", String)
    ], Ad.prototype, "picture", void 0);
    __decorate([
        (0, typeorm_1.ManyToOne)(function () { return User_1.User; }, function (user) { return user.ad; }),
        __metadata("design:type", User_1.User)
    ], Ad.prototype, "user", void 0);
    __decorate([
        (0, typeorm_1.Column)(),
        __metadata("design:type", Number)
    ], Ad.prototype, "userId", void 0);
    __decorate([
        (0, typeorm_1.OneToOne)(function () { return Carpooling_1.Carpooling; }, function (carpooling) { return (carpooling.info_ad); }),
        __metadata("design:type", Carpooling_1.Carpooling)
    ], Ad.prototype, "info_carpooling", void 0);
    __decorate([
        (0, typeorm_1.OneToOne)(function () { return Outing_1.Outing; }, function (outing) { return (outing.info_ad); }, { cascade: true }),
        __metadata("design:type", Outing_1.Outing)
    ], Ad.prototype, "info_outing", void 0);
    __decorate([
        (0, typeorm_1.OneToOne)(function () { return Tutoring_1.Tutoring; }, function (tutoring) { return (tutoring.info_ad); })
        //@JoinColumn()
        ,
        __metadata("design:type", Tutoring_1.Tutoring)
    ], Ad.prototype, "info_tutoring", void 0);
    __decorate([
        (0, typeorm_1.OneToMany)(function () { return Comment_1.Comment; }, function (comment) { return comment.ad; }),
        __metadata("design:type", Array)
    ], Ad.prototype, "comments", void 0);
    __decorate([
        (0, typeorm_1.CreateDateColumn)(),
        __metadata("design:type", Date)
    ], Ad.prototype, "created_at", void 0);
    __decorate([
        (0, typeorm_1.UpdateDateColumn)(),
        __metadata("design:type", Date)
    ], Ad.prototype, "updated_at", void 0);
    Ad = __decorate([
        (0, typeorm_1.Entity)()
    ], Ad);
    return Ad;
}());
exports.Ad = Ad;
//# sourceMappingURL=Ad.js.map