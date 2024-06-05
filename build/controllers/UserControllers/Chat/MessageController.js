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
exports.MessageController = void 0;
var ChatService_1 = require("../../../services/Users/Chat/ChatService");
var MessageService_1 = require("../../../services/Users/Chat/MessageService");
var class_validator_1 = require("class-validator");
var createMessageDto_1 = require("./dto/createMessageDto");
var class_transformer_1 = require("class-transformer");
var errors_1 = require("../../../errors/errors");
var nats_1 = require("../../../utils/nats");
var MessageController = /** @class */ (function () {
    function MessageController() {
        this.messageService = new MessageService_1.MessageService();
        this.chatService = new ChatService_1.ChatService();
    }
    MessageController.prototype.create = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var userId, createMessageDto, isChat, isAuthorised, message, err_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 5, , 6]);
                        userId = req.user.id;
                        createMessageDto = (0, class_transformer_1.plainToClass)(createMessageDto_1.CreateMessageDto, req.body);
                        // les données du body sont valides ?
                        return [4 /*yield*/, (0, class_validator_1.validateOrReject)(createMessageDto).catch(function (errors) {
                                throw new errors_1.BadRequestError(JSON.stringify(errors));
                            })];
                    case 1:
                        // les données du body sont valides ?
                        _a.sent();
                        return [4 /*yield*/, this.chatService.isChat(createMessageDto.chatId)];
                    case 2:
                        isChat = _a.sent();
                        if (!isChat) {
                            throw new errors_1.NotFoundError("Le chat n'existe pas");
                        }
                        return [4 /*yield*/, this.chatService.isUserInChat(userId, createMessageDto.chatId)];
                    case 3:
                        isAuthorised = _a.sent();
                        if (!isAuthorised) {
                            throw new errors_1.ForbiddenError("Vous n'avez pas l'autorisation de publier dans ce chat");
                        }
                        return [4 /*yield*/, this.messageService.create(createMessageDto)];
                    case 4:
                        message = _a.sent();
                        //envoie message de confirmation
                        res.status(201).json({
                            data: { message: message },
                            date: new Date(),
                            message: "le message a bien été envoyé",
                        });
                        return [2 /*return*/];
                    case 5:
                        err_1 = _a.sent();
                        res.send(err_1.message);
                        return [3 /*break*/, 6];
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    MessageController.prototype.delete = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var userId, message;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        userId = req.user.id;
                        return [4 /*yield*/, this.messageService.getById(+req.params.id)];
                    case 1:
                        message = _a.sent();
                        //autorisation à supprimer le message ?
                        if (message.userId != userId) {
                            throw new errors_1.ForbiddenError("Vous n'avez pas l'autorisation de supprimer ce message");
                        }
                        //suppression et confirmation suppression
                        return [4 /*yield*/, this.messageService.delete(+req.params.id)];
                    case 2:
                        //suppression et confirmation suppression
                        _a.sent();
                        res.status(204).json({
                            message: "Si le message existait il a été supprimé",
                        });
                        return [2 /*return*/];
                }
            });
        });
    };
    //Pour Nats ms
    MessageController.prototype.read = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var data, err_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, (0, nats_1.send)("findOneMessage", { id: req.params.id })];
                    case 1:
                        data = _a.sent();
                        console.log("🚀 ~ MessageController ~ read ~ data:", data);
                        res.json(data);
                        return [3 /*break*/, 3];
                    case 2:
                        err_2 = _a.sent();
                        console.error("Error in read method: ".concat(err_2.message));
                        res.status(500).json({ error: err_2.message });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    MessageController.prototype.createMessage = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var message, err_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, (0, nats_1.send)("creatMessage", req.body)
                            //envoie message de confirmation
                        ];
                    case 1:
                        message = _a.sent();
                        //envoie message de confirmation
                        res.status(201).json({
                            data: { message: message },
                            date: new Date(),
                            message: "le message a bien été envoyé",
                        });
                        return [2 /*return*/];
                    case 2:
                        err_3 = _a.sent();
                        res.send(err_3.message);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    return MessageController;
}());
exports.MessageController = MessageController;
//# sourceMappingURL=MessageController.js.map