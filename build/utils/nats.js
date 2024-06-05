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
exports.emit = exports.send = void 0;
var nats_1 = require("nats");
var uuid_1 = require("uuid");
var sc = (0, nats_1.StringCodec)();
var jc = (0, nats_1.JSONCodec)();
function connectNats() {
    return __awaiter(this, void 0, void 0, function () {
        var nc, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, (0, nats_1.connect)({ servers: "nats://localhost:4222" })];
                case 1:
                    nc = _a.sent();
                    console.log("connected to ".concat(nc.getServer()));
                    // this promise indicates the client closed
                    // const done = nc.closed();
                    // do something with the connection
                    // close the connection
                    // await nc.close();
                    // check if the close was OK
                    // const err = await done;
                    // if (err) {
                    //   console.log(`error closing:`, err);
                    // }
                    return [2 /*return*/, nc];
                case 2:
                    err_1 = _a.sent();
                    console.log("error connecting to ".concat(JSON.stringify(err_1)));
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
}
function send(subject, data) {
    return __awaiter(this, void 0, void 0, function () {
        var nc, res;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    nc = connectNats();
                    return [4 /*yield*/, nc];
                case 1: return [4 /*yield*/, (_a.sent())
                        .request(subject, jc.encode({ data: data, id: (0, uuid_1.v4)() }), { timeout: 1000 })
                        .then(function (m) {
                        console.log("got response: ".concat(sc.decode(m.data)));
                        return jc.decode(m.data);
                    })
                        .catch(function (err) {
                        console.log("problem with request: ".concat(err.message));
                    })];
                case 2:
                    res = _a.sent();
                    console.log("🚀 ~ send ~ res:", res);
                    return [2 /*return*/, res.response];
            }
        });
    });
}
exports.send = send;
function emit(subject, data) {
    return __awaiter(this, void 0, void 0, function () {
        var nc;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log("🚀 ~ emit ~ subject: string, data: any:", subject, data);
                    nc = connectNats();
                    return [4 /*yield*/, nc];
                case 1:
                    (_a.sent()).publish("test", jc.encode({ message: "world" }));
                    return [2 /*return*/];
            }
        });
    });
}
exports.emit = emit;
//# sourceMappingURL=nats.js.map