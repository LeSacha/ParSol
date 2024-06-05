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
exports.CapoolingAdService = void 0;
var typeorm_1 = require("typeorm");
var data_source_1 = require("../../data-source");
var Carpooling_1 = require("../../entities/ads/Carpooling");
var AdService_1 = require("./AdService");
var CapoolingAdService = /** @class */ (function () {
    function CapoolingAdService() {
        this.carpoolingRepository = data_source_1.AppDataSource.getRepository(Carpooling_1.Carpooling);
        this.adService = new AdService_1.AdService();
    }
    CapoolingAdService.prototype.create = function (body) {
        return __awaiter(this, void 0, void 0, function () {
            var ad, carpooling;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.adService.create(body)];
                    case 1:
                        ad = _a.sent();
                        carpooling = this.carpoolingRepository.create(body);
                        carpooling.info_ad = ad;
                        return [4 /*yield*/, this.carpoolingRepository.save(carpooling)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, carpooling];
                }
            });
        });
    };
    CapoolingAdService.prototype.getAllCarpooling = function (filter) {
        return __awaiter(this, void 0, void 0, function () {
            var closeDepartureCarpoolingList, closeArrivalCarpoolingList, carpoolingList;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        closeDepartureCarpoolingList = [];
                        closeArrivalCarpoolingList = [];
                        return [4 /*yield*/, this.carpoolingRepository.find({
                                relations: { info_ad: { comments: true } },
                                where: {
                                    departure_time: filter.departure_time &&
                                        (0, typeorm_1.MoreThanOrEqual)(new Date(filter.departure_time)),
                                },
                                order: {
                                    departure_time: "asc",
                                },
                            })];
                    case 1:
                        carpoolingList = _a.sent();
                        if ((!filter.place_departure ||
                            filter.place_departure.name === "") && (!filter.place_arrival ||
                            filter.place_arrival.name === "")) {
                            return [2 /*return*/, carpoolingList];
                        }
                        if (filter.place_departure && filter.place_departure.name != "") {
                            console.log("ligne 37");
                            closeDepartureCarpoolingList = carpoolingList.filter(function (carpooling) {
                                return _this.isDistanceOk([
                                    carpooling.departure_longitude,
                                    carpooling.departure_latitude,
                                ], [
                                    filter.place_departure.longitude,
                                    filter.place_departure.latitude,
                                ]);
                            });
                        }
                        if (filter.place_arrival && filter.place_arrival.name != "") {
                            console.log("ligne 55");
                            closeArrivalCarpoolingList = carpoolingList.filter(function (carpooling) {
                                return _this.isDistanceOk([
                                    carpooling.arrival_longitude,
                                    carpooling.arrival_latitude,
                                ], [
                                    filter.place_arrival.longitude,
                                    filter.place_arrival.latitude,
                                ]);
                            });
                        }
                        if (!filter.place_departure || filter.place_departure.name === "") {
                            return [2 /*return*/, closeArrivalCarpoolingList];
                        }
                        if (!filter.place_arrival || filter.place_arrival.name === "") {
                            return [2 /*return*/, closeDepartureCarpoolingList];
                        }
                        return [2 /*return*/, closeDepartureCarpoolingList.filter(function (carpooling) {
                                return _this.isDistanceOk([
                                    carpooling.arrival_longitude,
                                    carpooling.arrival_latitude,
                                ], [
                                    filter.place_arrival.longitude,
                                    filter.place_arrival.latitude,
                                ]);
                            })];
                }
            });
        });
    };
    CapoolingAdService.prototype.isDistanceOk = function (coordinates1, coordinates2) {
        var CoordinateA = {
            latitude: coordinates1[1],
            longitude: coordinates1[0],
        };
        var CoordinateB = {
            latitude: coordinates2[1],
            longitude: coordinates2[0],
        };
        var degreesToRadians = function (degrees) {
            var radians = (degrees * Math.PI) / 180;
            return radians;
        };
        var calcCoordsDistance = function (starting, destination) {
            var startingLat = degreesToRadians(starting.latitude);
            var startingLong = degreesToRadians(starting.longitude);
            var destinationLat = degreesToRadians(destination.latitude);
            var destinationLong = degreesToRadians(destination.longitude);
            // Radius of the Earth in kilometers
            var radius = 6571;
            // Haversine equation
            var distanceInKilometers = Math.acos(Math.sin(startingLat) * Math.sin(destinationLat) +
                Math.cos(startingLat) * Math.cos(destinationLat) *
                    Math.cos(startingLong - destinationLong)) * radius;
            return Math.floor(distanceInKilometers * 100) / 100;
        };
        var d = calcCoordsDistance(CoordinateA, CoordinateB);
        if (d < 20) {
            return true;
        }
        else {
            return false;
        }
    };
    CapoolingAdService.prototype.findCarpoolingById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var err_1, message;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.carpoolingRepository.findOneOrFail({
                                where: {
                                    id: id,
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
    CapoolingAdService.prototype.delete = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var err_2, message;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.carpoolingRepository.delete(id)];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        err_2 = _a.sent();
                        message = err_2.message ? err_2.message : err_2;
                        throw new Error(message);
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    CapoolingAdService.prototype.update = function (id, body) {
        return __awaiter(this, void 0, void 0, function () {
            var err_3, message;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.carpoolingRepository.update(id, body)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, this.carpoolingRepository.findOne({
                                where: {
                                    id: id,
                                },
                                select: {
                                    id: true,
                                },
                                relations: {
                                    info_ad: true,
                                },
                            })];
                    case 2:
                        err_3 = _a.sent();
                        message = err_3.message ? err_3.message : err_3;
                        throw new Error(message);
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    return CapoolingAdService;
}());
exports.CapoolingAdService = CapoolingAdService;
//# sourceMappingURL=CarpoolingAdService.js.map