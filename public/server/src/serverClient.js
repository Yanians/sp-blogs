"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const dotenv_1 = tslib_1.__importDefault(require("dotenv"));
dotenv_1.default.config(); // ✅ Correct relative to transpiled location
require("tsconfig-paths/register");
const path_1 = tslib_1.__importDefault(require("path"));
const node_os_1 = tslib_1.__importDefault(require("node:os"));
// third party
const express_1 = tslib_1.__importDefault(require("express"));
const compression_1 = tslib_1.__importDefault(require("compression"));
const passport_1 = tslib_1.__importDefault(require("passport"));
const http_1 = require("http");
const ws_1 = require("ws");
//4. Local imports (config/db/routes)
const config = tslib_1.__importStar(require("./config"));
const connect_1 = require("./authentication/connect");
const handleRenderClient_1 = tslib_1.__importDefault(require("./handleRenderClient"));
//  5. Side-effect import: must be after passport and before routes
require("./authentication/passport-config"); // make sure this file is imported
require("./authentication/passportGoogle");
require("./authentication/passportFacebook");
// webpack server middleware
const webpack_1 = tslib_1.__importDefault(require("webpack"));
const webpack_dev_middleware_1 = tslib_1.__importDefault(require("webpack-dev-middleware"));
const webpack_hot_middleware_1 = tslib_1.__importDefault(require("webpack-hot-middleware"));
const webpack_config_1 = tslib_1.__importDefault(require("../../client/webpack.config"));
const apiRoutes_1 = tslib_1.__importDefault(require("./apiRoutes"));
const app = (0, express_1.default)();
// only used for development
if (process.env.NODE_ENV !== 'production') {
    const config = (0, webpack_config_1.default)('development');
    const compiler = (0, webpack_1.default)(config);
    // console.log('PUBLIC PATH:::',config.output.publicPath);
    app.use((0, webpack_dev_middleware_1.default)(compiler, {
        publicPath: config.output.publicPath,
        serverSideRender: true,
        writeToDisk: false,
    }));
    app.use((0, webpack_hot_middleware_1.default)(compiler, {
        path: '/__webpack_hmr',
    }));
}
//for debugging
// app.use(express.urlencoded({ extended: true })); // Facebook sends form-urlencoded
// app.use((req, res, next) => {
//   console.log(`[${req.method}] ${req.url}`);
//   next();
// });
/**
 * for debugging purpose
 */
app.use((req, res, next) => {
    res.on('finish', () => {
        console.log(`${req.method} ${req.originalUrl} -> ${res.getHeader('Content-Type')}`);
    });
    next();
});
app.use((0, compression_1.default)());
app.use(passport_1.default.initialize());
app.use('/api', apiRoutes_1.default);
const staticDirs = [
    "profiles",
    "blogs_images",
    "backgrounds",
    "portfolio",
    "svg",
];
// build frontend
const buildDir = path_1.default.resolve(__dirname, '../../../public/build');
const cssBuildDir = path_1.default.resolve(__dirname, '../../../public/build/static/css');
// app.use(express.static(clientBuildPath));
// console.log('CSS path ',cssBuildDir)
app.use(express_1.default.static(buildDir));
app.use(express_1.default.static(cssBuildDir));
staticDirs.forEach(dir => {
    app.use(express_1.default.static(path_1.default.resolve(__dirname, '../../static/images/' + dir), { index: false }));
});
app.get("/favicon.ico", (req, res) => {
    res.sendFile(path_1.default.resolve('/favicon.ico'));
});
// /^(?!\/api).+/
app.get("*", (req, res, next) => {
    const accept = req.headers.accept || '';
    if (accept.includes('text/html')) {
        return (0, handleRenderClient_1.default)(req, res);
    }
    // For non-HTML (e.g., .js, .css), let it 404 or fall back to static
    next();
});
const server = (0, http_1.createServer)(app); // need further research for functional code.
const wss = new ws_1.WebSocketServer({ server });
// console.log('from wss:::::::::',wss);
// ✅ Create WebSocket server
wss.on("connection", (ws) => {
    // console.log("Client connected for live reload:::::::::::::::::::::::::::::");
    ws.send("reload"); // Send reload signal
});
const PORT = Number(config.PORT) || 5000;
const HOST = config.HOST || 'localhost';
const startServer = async () => {
    await (0, connect_1.connectDatabase)();
    server.listen(PORT, HOST, () => {
        console.info(`Express server is listening at ${config.SERVER_URL}`, `Free Mem: ${node_os_1.default.freemem() / 4096 / 4096} MB`);
    });
};
startServer();
