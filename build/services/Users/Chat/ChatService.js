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
exports.ChatService = void 0;
var data_source_1 = require("../../../data-source");
var Chat_1 = require("../../../entities/users/chat/Chat");
var UserHasChat_1 = require("../../../entities/users/chat/UserHasChat");
var errors_1 = require("../../../errors/errors");
var ChatService = /** @class */ (function () {
    function ChatService() {
        this.chatRepository = data_source_1.AppDataSource.getRepository(Chat_1.Chat);
        this.userHasChatRepository = data_source_1.AppDataSource.getRepository(UserHasChat_1.UserHasChat);
    }
    ChatService.prototype.create = function (_a) {
        var name = _a.name;
        return __awaiter(this, void 0, void 0, function () {
            var chat;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        chat = this.chatRepository.create({ name: name });
                        return [4 /*yield*/, this.chatRepository.save(chat)];
                    case 1:
                        _b.sent();
                        return [2 /*return*/, chat];
                }
            });
        });
    };
    ChatService.prototype.createUserHasChat = function (body) {
        return __awaiter(this, void 0, void 0, function () {
            var userHasChat;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        userHasChat = this.userHasChatRepository.create(body);
                        return [4 /*yield*/, this.userHasChatRepository.save(userHasChat)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, userHasChat];
                }
            });
        });
    };
    ChatService.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var chat;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.chatRepository.findOne({
                            where: { id: id },
                            relations: { messages: true,
                                users: { user: true }
                            },
                        })];
                    case 1:
                        chat = _a.sent();
                        if (chat === null) {
                            throw new errors_1.NotFoundError("No chat found");
                        }
                        return [2 /*return*/, chat];
                }
            });
        });
    };
    // async getById(id: number) {
    //   console.log("log1 service");
    //   const chat = await this.chatRepository
    //     .createQueryBuilder("chat")
    //     .leftJoinAndSelect("chat.messages", "messages")
    //     .leftJoinAndSelect("chat.users", "users")
    //     .leftJoinAndSelect("users.user", "user")
    //     .leftJoinAndSelect("user.info_parent", "info_parent")
    //     .where("chat.id = :id", { id })
    //     .getOne();
    //   console.log("log2 service");
    //   if (!chat) {
    //     throw new NotFoundError("No chat found");
    //   }
    //   console.log("log3 service");
    //   console.log("🚀 ~ ChatService ~ getById ~ chat:", chat);
    //   return chat;
    // }
    ChatService.prototype.isUserInChat = function (userId, chatId) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userHasChatRepository.findOne({
                            where: { userId: userId, chatId: chatId },
                        })];
                    case 1:
                        user = _a.sent();
                        if (user === null) {
                            return [2 /*return*/, false];
                        }
                        else {
                            return [2 /*return*/, true];
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    ChatService.prototype.isChat = function (chatId) {
        return __awaiter(this, void 0, void 0, function () {
            var chat;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.chatRepository.findOne({
                            where: { id: chatId },
                        })];
                    case 1:
                        chat = _a.sent();
                        if (chat === null) {
                            return [2 /*return*/, false];
                        }
                        else {
                            return [2 /*return*/, true];
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    ChatService.prototype.getChatListByUserId = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var listOfChats, chatIds;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userHasChatRepository.find({
                            where: { userId: userId },
                            select: { chatId: true },
                        })];
                    case 1:
                        listOfChats = _a.sent();
                        if (listOfChats.length === 0) {
                            throw new errors_1.NotFoundError("No chat found");
                        }
                        chatIds = listOfChats.map(function (chat) { return chat.chatId; });
                        return [2 /*return*/, chatIds];
                }
            });
        });
    };
    return ChatService;
}());
exports.ChatService = ChatService;
//# sourceMappingURL=ChatService.js.map