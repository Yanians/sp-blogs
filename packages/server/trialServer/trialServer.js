

// import express from 'express';
const express = require('express');
const os = require('node:os');
// import os from 'node:os';
const {PORT, HOST, SERVER_URL } = require('../src/config.ts');
// import * as config from '../src/config';


// webpack server middleware
// import webpack from 'webpack';
const webpack = require('webpack');
const webpackDevMiddleware = require('webpack-dev-middleware');
const webpackHotMiddleware =require('webpack-hot-middleware')
const clientConfig = require('../../trialClient/webpack.config.trial.js');

const path = require('path');
const app = express();
// only used for development
if (process.env.NODE_ENV !== 'production') {
      const config = clientConfig('development');
      const compiler = webpack(config);
console.log('PUBLIC PATH:::',config.output.publicPath);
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

const trialPath = path.join(__dirname,'../../','trialClient/public/');
const staticDirs = path.join(__dirname, '../../','trialClient/src/images/');
  const staticImages = [
      "gallery",
    ];

    // for debugging
    app.use((req, res, next) => {
      res.on('finish', () => {
      console.log(`${req.method} ${req.originalUrl} -> ${res.getHeader('Content-Type')}`);
      });
      next();
    });

      app.use(express.static(trialPath));

      staticImages.forEach((dir)=> {
            app.use(express.static(path.resolve(__dirname,staticDirs+dir),{index:false}))
      })

      app.get("/favicon.ico", (req, res) => {
        res.sendFile(path.resolve('/favicon.ico'));
      });

      app.get('/*', function(req, res){
            res.sendFile(path.join(trialPath,'index.html'));
      });

      // const PORT = config.PORT || 5000;
      // const HOST = config.HOST || 'localhost';

      const startServer = async() => {
          app.listen(PORT, HOST, ()=> {
           console.log(`Server is running on port ${SERVER_URL}.
           Free Mem: ${os.freemem() / 4096 / 4096} MB`);
         });
      }
      startServer();

      