"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OutingAdService = void 0;
var typeorm_1 = require("typeorm");
var data_source_1 = require("../../data-source");
var Ad_1 = require("../../entities/ads/Ad");
var Outing_1 = require("../../entities/ads/Outing");
var AdService_1 = require("./AdService");
var errors_1 = require("../../errors/errors");
var OutingAdService = /** @class */ (function () {
    function OutingAdService() {
        this.outingRepository = data_source_1.AppDataSource.getRepository(Outing_1.Outing);
        this.adService = new AdService_1.AdService();
        this.adRepository = data_source_1.AppDataSource.getRepository(Ad_1.Ad);
    }
    OutingAdService.prototype.create = function (body) {
        return __awaiter(this, void 0, void 0, function () {
            var ad, outing;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.adService.create(body)];
                    case 1:
                        ad = (_a.sent());
                        return [4 /*yield*/, this.outingRepository.create(body)];
                    case 2:
                        outing = (_a.sent());
                        outing.info_ad = ad;
                        //ad.info_outing = outing
                        return [4 /*yield*/, this.outingRepository.save(outing)];
                    case 3:
                        //ad.info_outing = outing
                        _a.sent();
                        return [2 /*return*/, outing];
                }
            });
        });
    };
    OutingAdService.prototype.delete = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.outingRepository.delete(id)];
                    case 1:
                        result = _a.sent();
                        if (result.affected === 0) {
                            throw new Error("La suppression a échoué, l'annonce n'existe pas avec l'id " + id);
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    OutingAdService.prototype.getAllOutings = function (query) {
        return __awaiter(this, void 0, void 0, function () {
            var start, outings;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        start = query.start ? new Date(query.start) : undefined;
                        return [4 /*yield*/, this.outingRepository.find({
                                where: {
                                    schoolLevel: query.schoolLevel || undefined,
                                    start: start && (0, typeorm_1.MoreThanOrEqual)(start),
                                    price: query.price || undefined,
                                    // user: query.user|| undefined,
                                },
                                order: {
                                    start: "asc",
                                },
                                relations: {
                                    info_ad: true,
                                },
                            })];
                    case 1:
                        outings = _a.sent();
                        if (outings.length === 0) {
                            throw new errors_1.NotFoundError("Aucune annonce trouvé");
                        }
                        return [2 /*return*/, outings];
                }
            });
        });
    };
    OutingAdService.prototype.getMyOutings = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var outings;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.outingRepository.find({
                            where: {
                                info_ad: {
                                    userId: userId,
                                },
                            },
                            order: {
                                start: "asc",
                            },
                            relations: {
                                info_ad: true,
                            },
                        })];
                    case 1:
                        outings = _a.sent();
                        if (outings.length === 0) {
                            throw new errors_1.NotFoundError("Aucune sortie trouvée pour cet utilisateur.");
                        }
                        return [2 /*return*/, outings];
                }
            });
        });
    };
    OutingAdService.prototype.findOutingById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var err_1, message;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.outingRepository.findOne({
                                where: {
                                    id: id,
                                },
                                select: {
                                    id: true,
                                    price: true,
                                    start: true,
                                    end: true,
                                    schoolLevel: true,
                                },
                                relations: {
                                    info_ad: true,
                                },
                            })];
                    case 1: return [2 /*return*/, _a.sent()];
                    case 2:
                        err_1 = _a.sent();
                        message = err_1.message ? err_1.message : err_1;
                        throw new Error(message);
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    OutingAdService.prototype.update = function (id, adData, outingData) {
        return __awaiter(this, void 0, void 0, function () {
            var err_2, message;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 5, , 6]);
                        console.log("on entre dans le try update");
                        if (!(adData && adData.id)) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.adRepository.update(adData.id, adData)];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2: 
                    // Mettre à jour l'entité Outing
                    return [4 /*yield*/, this.outingRepository.update(id, outingData)];
                    case 3:
                        // Mettre à jour l'entité Outing
                        _a.sent();
                        console.log("update await");
                        return [4 /*yield*/, this.outingRepository.findOne({
                                where: { id: id },
                                select: {
                                    id: true,
                                    info_ad: {
                                        title: true,
                                        description: true,
                                        city: true,
                                        picture: true
                                    },
                                    schoolLevel: true,
                                    start: true,
                                    end: true,
                                    price: true,
                                },
                                relations: {
                                    info_ad: true,
                                },
                            })];
                    case 4: 
                    // Récupérer l'entité Outing mise à jour avec la relation info_ad
                    return [2 /*return*/, _a.sent()];
                    case 5:
                        err_2 = _a.sent();
                        console.error("Erreur capturée dans le catch:", err_2);
                        message = err_2.message ? err_2.message : err_2;
                        throw new Error(message);
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    return OutingAdService;
}());
exports.OutingAdService = OutingAdService;
//# sourceMappingURL=OutingAdService.js.map