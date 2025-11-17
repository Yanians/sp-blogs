import dotenv from 'dotenv';
dotenv.config() // ✅ Correct relative to transpiled location

import 'tsconfig-paths/register';
import path from "path";
import os from "node:os";

// third party
import express, { Request, Response } from "express";
import compression from 'compression';

import passport from 'passport';
import { createServer } from "http";
import { WebSocketServer } from "ws";

//4. Local imports (config/db/routes)
import * as config from './config';
import { connectDatabase } from './authentication/connect';
import HandleRenderClient from "./handleRenderClient";

//  5. Side-effect import: must be after passport and before routes
import './authentication/passport-config'; // make sure this file is imported
import './authentication/passportGoogle';
import './authentication/passportFacebook';

// webpack server middleware
import webpack from 'webpack';
import webpackDevMiddleware from 'webpack-dev-middleware';
import webpackHotMiddleware from 'webpack-hot-middleware';
import clientConfig from '../../client/webpack.config';

import apiRoute from './apiRoutes';
const app = express();

// only used for development
if (process.env.NODE_ENV !== 'production') {
  const config = clientConfig('development');
  const compiler = webpack(config as any);
// console.log('PUBLIC PATH:::',config.output.publicPath);
  app.use(
    webpackDevMiddleware(compiler, {
      publicPath: config.output.publicPath,
      serverSideRender:true,
      writeToDisk: false,
    })
  );

  app.use(
    webpackHotMiddleware(compiler, {
      path: '/__webpack_hmr',
    })
  );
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

app.use(compression());
app.use(passport.initialize());
app.use('/api',apiRoute);

    const staticDirs = [
      "profiles",
      "blogs_images",
      "backgrounds",
      "portfolio",
      "svg",
    ];

// build frontend

const buildDir = path.resolve(__dirname, '../../../public/build');
const cssBuildDir = path.resolve(__dirname, '../../../public/build/static/css');
// app.use(express.static(clientBuildPath));
// console.log('CSS path ',cssBuildDir)
app.use(express.static(buildDir));
app.use(express.static(cssBuildDir));

staticDirs.forEach(dir => {
  app.use(express.static(path.resolve(__dirname,'../../static/images/'+ dir), { index: false }));
});

app.get("/favicon.ico", (req, res) => {
  res.sendFile(path.resolve('/favicon.ico'));
});

// /^(?!\/api).+/
app.get("*", (req: Request, res: Response, next) => {
  const accept = req.headers.accept || '';
   if (accept.includes('text/html')) {
    return HandleRenderClient(req, res);
  }
// For non-HTML (e.g., .js, .css), let it 404 or fall back to static
  next();
});

const server = createServer(app); // need further research for functional code.
const wss = new WebSocketServer({ server });
// console.log('from wss:::::::::',wss);
// ✅ Create WebSocket server
wss.on("connection", (ws) => {
  // console.log("Client connected for live reload:::::::::::::::::::::::::::::");
  ws.send("reload"); // Send reload signal
});

const PORT: number = Number(config.PORT) || 5000;
const HOST: string = config.HOST || 'localhost';

const startServer = async () => {
  await connectDatabase();
server.listen(PORT, HOST,() => {
  console.info(`Express server is listening at ${config.SERVER_URL}`,
       `Free Mem: ${os.freemem() / 4096 / 4096} MB`,
  );
});
}

startServer();