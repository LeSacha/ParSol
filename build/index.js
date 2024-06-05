"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var dotenv_1 = __importDefault(require("dotenv"));
var routes_1 = require("./routes");
var data_source_1 = require("./data-source");
var bodyParser = __importStar(require("body-parser"));
var jwtCheck_1 = require("./middleware/jwtCheck");
var jwtCheckRefresh_1 = require("./middleware/jwtCheckRefresh");
var cors_1 = __importDefault(require("cors"));
var app = (0, express_1.default)();
app.use((0, cors_1.default)());
dotenv_1.default.config();
app.use(bodyParser.json());
app.use("/api/*", jwtCheck_1.jwtCheck);
app.use("/auth/refreshToken", jwtCheckRefresh_1.jwtCheckRefresh);
data_source_1.AppDataSource.initialize()
    .then(function () {
    console.log("Data Source has been initialized!");
    routes_1.Routes.forEach(function (route) {
        app[route.method](route.route, function (req, res, next) {
            var result = new route.controller()[route.action](req, res, next);
            if (result instanceof Promise) {
                result
                    .then(function (result) {
                    return result !== null && result !== undefined
                        ? res.send(result)
                        : undefined;
                })
                    .catch(function (error) {
                    if (error.statusCode) {
                        res.status(error.statusCode);
                    }
                    ;
                    res.send(error);
                });
            }
            else if (result !== null && result !== undefined) {
                res.json(result);
            }
        });
    });
})
    .catch(function (err) {
    console.error("Error during Data Source initialization", err);
});
app.listen(process.env.PORT);
console.log("express runing on port : ", process.env.PORT);
//# sourceMappingURL=index.js.map