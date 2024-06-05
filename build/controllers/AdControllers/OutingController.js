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
exports.OutingController = void 0;
var OutingAdService_1 = require("../../services/Ads/OutingAdService");
var createAdDto_1 = require("../DTO/createAdDto");
var class_transformer_1 = require("class-transformer");
var class_validator_1 = require("class-validator");
var OutingController = /** @class */ (function () {
    function OutingController() {
        this.outingadService = new OutingAdService_1.OutingAdService();
    }
    OutingController.prototype.createOuting = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var createOutingDTO, outing;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        createOutingDTO = (0, class_transformer_1.plainToClass)(createAdDto_1.CreateOutingDto, req.body);
                        return [4 /*yield*/, (0, class_validator_1.validateOrReject)(createOutingDTO).catch(function (errors) {
                                console.log("Promise rejected (validation failed). Errors: ", errors);
                                throw new Error(JSON.stringify(errors));
                            })];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, this.outingadService.create(createOutingDTO)];
                    case 2:
                        outing = _a.sent();
                        return [2 /*return*/, { data: { outing: outing }, message: "nouveau annonce ajoutée" }];
                }
            });
        });
    };
    OutingController.prototype.getAllOutings = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, schoolLevel, start, price, outings, error_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        _a = req.query, schoolLevel = _a.schoolLevel, start = _a.start, price = _a.price;
                        console.log("🚀 ~ OutingController ~ getAllOutings ~ req.query:", req.query);
                        console.log("🚀 ~ OutingController ~ getAllOutings ~ { schoolLevel, start, price }:", { schoolLevel: schoolLevel, start: start, price: price });
                        return [4 /*yield*/, this.outingadService.getAllOutings(req.query)];
                    case 1:
                        outings = _b.sent();
                        return [2 /*return*/, { outing: outings, message: "Les annonces sont récupérées" }];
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
    OutingController.prototype.getMyOutings = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var userId, outings, error_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        userId = req.user.id;
                        console.log("🚀 ~ OutingController ~ getMyOutings ~ userId:", userId);
                        return [4 /*yield*/, this.outingadService.getMyOutings(userId)];
                    case 1:
                        outings = _a.sent();
                        console.log("🚀 ~ OutingController ~ getMyOutings ~ outings:", outings);
                        return [2 /*return*/, { outing: outings, message: "Les sorties sont récupérées" }];
                    case 2:
                        error_2 = _a.sent();
                        console.log(error_2);
                        res.send(error_2.message);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    OutingController.prototype.findOutingById = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var ad, err_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.outingadService.findOutingById(+req.params.id)];
                    case 1:
                        ad = _a.sent();
                        if (!ad || ad === undefined) {
                            throw new Error("Pas d'annonce à cet id");
                        }
                        return [2 /*return*/, {
                                data: { ad: ad },
                                date: new Date(),
                                message: "l'annonce' a été trouvée",
                            }];
                    case 2:
                        err_1 = _a.sent();
                        res.send(err_1.message);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    OutingController.prototype.OutingDelete = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var ad, error_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 3, , 4]);
                        return [4 /*yield*/, this.outingadService.findOutingById(+req.params.id)];
                    case 1:
                        ad = _a.sent();
                        if (!ad) {
                            return [2 /*return*/, { message: "Pas d'annonce avec l'id " + req.params.id }];
                        }
                        return [4 /*yield*/, this.outingadService.delete(+req.params.id)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, { message: "L'annonce a été supprimée" }];
                    case 3:
                        error_3 = _a.sent();
                        return [2 /*return*/, { message: error_3.message }];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    OutingController.prototype.OutingUpdate = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var id, adData, outingData, ad, err_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 3, , 4]);
                        console.log("on entre dans le try");
                        id = +req.params.id;
                        adData = req.body.info_ad;
                        outingData = req.body;
                        if (isNaN(id)) {
                            throw new Error("L'ID fourni n'est pas un nombre valide.");
                        }
                        if (!adData || !outingData) {
                            throw new Error("Les données nécessaires pour la mise à jour ne sont pas complètes.");
                        }
                        console.log("on passe ligne 2");
                        return [4 /*yield*/, this.outingadService.update(id, adData, outingData)];
                    case 1:
                        _a.sent();
                        console.log("on passe ligne3");
                        console.log("🚀 ~ OutingController ~ req.body:", req.body);
                        return [4 /*yield*/, this.outingadService.findOutingById(id)];
                    case 2:
                        ad = _a.sent();
                        console.log("🚀 ~ OutingController ~ ad:", ad);
                        return [2 /*return*/, { data: { ad: ad }, message: "l'annonce a été modifiée" }];
                    case 3:
                        err_2 = _a.sent();
                        console.error("Erreur capturée dans le catch:", err_2);
                        res.status(500).send({ error: err_2.message });
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    return OutingController;
}());
exports.OutingController = OutingController;
//# sourceMappingURL=OutingController.js.map