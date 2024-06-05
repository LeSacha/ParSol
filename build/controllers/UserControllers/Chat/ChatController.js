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
exports.ChatController = void 0;
var ChatService_1 = require("../../../services/Users/Chat/ChatService");
var createChatDto_1 = require("./dto/createChatDto");
var class_validator_1 = require("class-validator");
var class_transformer_1 = require("class-transformer");
var errors_1 = require("../../../errors/errors");
var nats_1 = require("../../../utils/nats");
var ChatController = /** @class */ (function () {
    function ChatController() {
        this.chatService = new ChatService_1.ChatService();
    }
    ChatController.prototype.getAll = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var userId, chatIdList, chatList;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        userId = req.user.id;
                        return [4 /*yield*/, this.chatService.getChatListByUserId(userId)];
                    case 1:
                        chatIdList = _a.sent();
                        return [4 /*yield*/, Promise.all(chatIdList.map(function (chatId) { return __awaiter(_this, void 0, void 0, function () {
                                var chat;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, this.chatService.getById(chatId)];
                                        case 1:
                                            chat = _a.sent();
                                            return [2 /*return*/, chat];
                                    }
                                });
                            }); }))];
                    case 2:
                        chatList = _a.sent();
                        res.status(200).json({
                            message: "Chats de l'utilisateur ".concat(userId),
                            data: { chatList: chatList },
                            date: new Date(),
                        });
                        return [2 /*return*/];
                }
            });
        });
    };
    ChatController.prototype.create = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var createChatDto, chat, userHasChat;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        createChatDto = (0, class_transformer_1.plainToClass)(createChatDto_1.CreateChatDto, req.body);
                        // les données du body sont valides ?
                        return [4 /*yield*/, (0, class_validator_1.validateOrReject)(createChatDto).catch(function (errors) {
                                throw new errors_1.BadRequestError(JSON.stringify(errors));
                            })];
                    case 1:
                        // les données du body sont valides ?
                        _a.sent();
                        return [4 /*yield*/, this.chatService.create(createChatDto)];
                    case 2:
                        chat = _a.sent();
                        userHasChat = Promise.all(createChatDto.users.map(function (user) {
                            return _this.chatService.createUserHasChat({
                                chatId: chat.id,
                                userId: user,
                            });
                        }));
                        res.status(201).json({
                            message: "Chat créé avec succès",
                            data: { chat: chat },
                            date: new Date(),
                        });
                        return [2 /*return*/];
                }
            });
        });
    };
    ChatController.prototype.read = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var userId, isChat, isAuthorised, chat;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        userId = req.user.id;
                        console.log("log1 controller");
                        return [4 /*yield*/, this.chatService.isChat(+req.params.id)];
                    case 1:
                        isChat = _a.sent();
                        if (!isChat) {
                            throw new errors_1.NotFoundError("Le chat n'existe pas");
                        }
                        return [4 /*yield*/, this.chatService.isUserInChat(userId, +req.params.id)];
                    case 2:
                        isAuthorised = _a.sent();
                        if (!isAuthorised) {
                            throw new errors_1.ForbiddenError("Vous n'avez pas l'autorisation d'accéder à ce chat");
                        }
                        return [4 /*yield*/, this.chatService.getById(+req.params.id)];
                    case 3:
                        chat = _a.sent();
                        res.status(200).json({ data: { chat: chat }, date: new Date() });
                        return [2 /*return*/];
                }
            });
        });
    };
    //Partie ms
    ChatController.prototype.getAllChatWithNats = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var userId, response, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        userId = req.user.id;
                        return [4 /*yield*/, (0, nats_1.send)("chatGetAll", { userId: userId })];
                    case 1:
                        response = _a.sent();
                        if (response.error) {
                            throw new Error(response.error);
                        }
                        res.status(200).json({
                            message: "Chats de l'utilisateur ".concat(userId),
                            data: { chatList: response.data },
                            date: new Date(),
                        });
                        return [3 /*break*/, 3];
                    case 2:
                        error_1 = _a.sent();
                        next(error_1);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    ChatController.prototype.createChatWithNats = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var chat;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, (0, nats_1.send)("creatChat", req.body)];
                    case 1:
                        chat = _a.sent();
                        res.status(201).json({
                            message: "Chat créé avec succès",
                            data: { chat: chat },
                            date: new Date(),
                        });
                        return [2 /*return*/];
                }
            });
        });
    };
    ChatController.prototype.readChat = function (req, res, next) {
        return __awaiter(this, void 0, void 0, function () {
            var chatId, response, error_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        // Récupération de l'id du user dans le payload
                        // const userId: number = req.user.id;
                        console.log("log1 controller");
                        chatId = req.params.id;
                        console.log("🚀 ~ ChatController ~ readChat ~ chatId:", chatId);
                        return [4 /*yield*/, (0, nats_1.send)("readChat", { chatId: chatId })];
                    case 1:
                        response = _a.sent();
                        if (!response || response.error) {
                            console.error("Erreur lors de la récupération du chat:", response === null || response === void 0 ? void 0 : response.error);
                            return [2 /*return*/, res.status(404).json({ error: "Le chat n'existe pas" })];
                        }
                        console.log("🚀 ~ send ~ res:", response);
                        return [2 /*return*/, response.data]; // Renvoyer la réponse
                    case 2:
                        error_2 = _a.sent();
                        return [2 /*return*/, res.status(500).json({ error: "Erreur interne du serveur" })];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    return ChatController;
}());
exports.ChatController = ChatController;
//# sourceMappingURL=ChatController.js.map