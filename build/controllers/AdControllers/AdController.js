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
exports.AdController = void 0;
var AdService_1 = require("../../services/Ads/AdService");
var class_transformer_1 = require("class-transformer");
var createAdDto_1 = require("../DTO/createAdDto");
var class_validator_1 = require("class-validator");
var AdController = /** @class */ (function () {
    function AdController() {
        this.adService = new AdService_1.AdService();
    }
    AdController.prototype.createAd = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var createAdDTO, ad;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        createAdDTO = (0, class_transformer_1.plainToClass)(createAdDto_1.CreateAdDto, req.body);
                        return [4 /*yield*/, (0, class_validator_1.validateOrReject)(createAdDTO).catch(function (errors) {
                                console.log("Promise rejected (validation failed). Errors: ", errors);
                                throw new Error(JSON.stringify(errors));
                            })];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.adService.create(createAdDTO)];
                    case 2:
                        ad = _a.sent();
                        return [2 /*return*/, { ad: ad, message: "nouveau annonce ajoutée" }];
                }
            });
        });
    };
    AdController.prototype.getAllAds = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, title, created_at, type, ads, error_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        _a = req.query, title = _a.title, created_at = _a.created_at, type = _a.type;
                        console.log("🚀 ~ AdController ~ getAllAds ~ req.query:", req.query);
                        console.log("🚀 ~ AdController ~ getAllAds ~ { title, created_at, type }:", { title: title, created_at: created_at, type: type });
                        return [4 /*yield*/, this.adService.getAllAds(req.query)];
                    case 1:
                        ads = _b.sent();
                        return [2 /*return*/, { ad: ads, message: "Les annonces sont récupérées" }];
                    case 2:
                        error_1 = _b.sent();
                        console.log(error_1);
                        res.send(error_1.message);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    AdController.prototype.findAdById = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var ad, err_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.adService.findAdById(+req.params.id)];
                    case 1:
                        ad = _a.sent();
                        if (!ad || ad === undefined) {
                            throw new Error("Pas d'annonce à cet id");
                        }
                        return [2 /*return*/, { data: { ad: ad }, date: new Date(), message: "l'annonce' a été trouvée" }];
                    case 2:
                        err_1 = _a.sent();
                        res.send(err_1.message);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    AdController.prototype.adDelete = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var ad;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.adService.findAdById(+req.params.id)];
                    case 1:
                        ad = _a.sent();
                        if (!ad && ad === undefined) {
                            return [2 /*return*/, { message: "pas d'annonce avec l'id " + req.params.id }];
                        }
                        return [4 /*yield*/, this.adService.adDelete(+req.params.id)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, { message: "l'annonce a été supprimée" }];
                }
            });
        });
    };
    AdController.prototype.outingAdDelete = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var ad;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.adService.findAdById(+req.params.id)];
                    case 1:
                        ad = _a.sent();
                        if (!ad && ad === undefined) {
                            return [2 /*return*/, { message: "pas d'annonce avec l'id " + req.params.id }];
                        }
                        return [4 /*yield*/, this.adService.outingAdDelete(+req.params.id)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, { message: "l'annonce a été supprimée" }];
                }
            });
        });
    };
    AdController.prototype.carpoolingAdDelete = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var ad;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.adService.findAdById(+req.params.id)];
                    case 1:
                        ad = _a.sent();
                        if (!ad && ad === undefined) {
                            return [2 /*return*/, { message: "pas d'annonce avec l'id " + req.params.id }];
                        }
                        return [4 /*yield*/, this.adService.carpoolingAdDelete(+req.params.id)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, { message: "l'annonce a été supprimée" }];
                }
            });
        });
    };
    AdController.prototype.tutoringAdDelete = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var ad;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.adService.findAdById(+req.params.id)];
                    case 1:
                        ad = _a.sent();
                        if (!ad && ad === undefined) {
                            return [2 /*return*/, { message: "pas d'annonce avec l'id " + req.params.id }];
                        }
                        return [4 /*yield*/, this.adService.tutoringAdDelete(+req.params.id)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, { message: "l'annonce a été supprimée" }];
                }
            });
        });
    };
    AdController.prototype.adUpdate = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var id, ad, err_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 3, , 4]);
                        id = +req.params.id;
                        return [4 /*yield*/, this.adService.update(id, req.body)];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.adService.findAdById(id)];
                    case 2:
                        ad = _a.sent();
                        return [2 /*return*/, { data: { ad: ad }, message: "l'annonce a été modifiée" }];
                    case 3:
                        err_2 = _a.sent();
                        res.send(err_2.message);
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    return AdController;
}());
exports.AdController = AdController;
//# sourceMappingURL=AdController.js.map