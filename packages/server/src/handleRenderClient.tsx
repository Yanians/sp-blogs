// NODEJS

import { Writable } from "stream"; //from nodejs 
import fs from 'fs'
import path from 'path';
import * as React from "react";

import { v4 as uuidv4 } from "uuid";
import { Request, Response } from "express-serve-static-core";

import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router";
// @EMOTION
// import createCache from "@emotion/cache";
import createEmotionServer from "@emotion/server/create-instance";
// MUI
// Redux
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "../../client/src/redux/reducers/rootReducer";
import App from "../../client/src/App";

//LOCAL
import { renderFullPage } from "./render";
import { getAllBlogPost } from './markdown/blogSource';
import { run } from './utils/traverse';
import createEmotionCache from "./mui_lib/createEmotionCache";

function getCSSStyleTags() {
  const cssDir = path.join(__dirname, '../../../public/build/static/css');
  console.log('SERVERCLIENT css',cssDir);
  if (!fs.existsSync(cssDir)) return "";

  const files = fs.readdirSync(cssDir);
  const cssFiles = files.filter((file) => file.endsWith(".css"));

  return cssFiles
    .map((file) => `<link rel="stylesheet" href="/${file}" crossorigin/>`)
    .join("\n");
}

  function getWebpackScriptTags(){
    const webpackDir = path.resolve(__dirname,'../../../public/build');
   console.log(webpackDir);
     if(!fs.existsSync(webpackDir)){
      return " ";
     }
    const files = fs.readdirSync(webpackDir);
    const jsFiles = files.filter(file => file.endsWith(".js"));  
    console.log(jsFiles);
    return jsFiles.map(file => `<script src="/${file}" defer></script>`).join("\n");
  }

  run().catch((error)=>{
   console.error(error);
   process.exit(1);
  });

  export function HandleRenderClient(req:Request, res:Response) {
    const { allBlogPost } = getAllBlogPost();
    // const preloadedState = {
    //   post:allBlogPost,
    // };

    const store = configureStore({
      reducer: rootReducer,
      // preloadedState,
    });

  const nonce = Buffer.from(uuidv4()).toString("base64");
  // const preloadedstate = store.getState(); // snapshot of Redux
  const emotionCache = createEmotionCache(); // ✅ Create a new cache per request
    const { extractCriticalToChunks, /* constructStyleTagsFromChunks*/ } = createEmotionServer(emotionCache);
    
const jsx = (
    <React.StrictMode>
      <Provider store={store}>
          <StaticRouter location={req.url}>
             <App sSrData={allBlogPost} nonce={nonce}/>
          </StaticRouter>    
      </Provider>
    </React.StrictMode>     
);
  
    const { pipe } = renderToPipeableStream(jsx, {

      onAllReady() {
        const chunks: Buffer[] = [];
        const writable = new Writable({
          write(chunk, _encoding, callback) {
            chunks.push(Buffer.from(chunk));
            callback();
          },

          final(callback) {

            const html = Buffer.concat(chunks).toString("utf8");
  
            // Emotion style extraction
            const { styles } = extractCriticalToChunks(html);

            const styleTags = styles.map(({key, ids, css})=>
              (`<style name="client_extraction" data-emotion="${key} ${ids.join(" ")}"  nonce="${nonce}">${css}</style>`))
              .join("");

            const scriptTags = getWebpackScriptTags(); // optional if you dynamically load chunks
            const cssStyleTags = getCSSStyleTags();
            console.log(cssStyleTags);
            const fullHTML = renderFullPage( html, styleTags, scriptTags, cssStyleTags, allBlogPost);
            res.status(200).send(fullHTML);
            callback();
          },
        });
  
        pipe(writable); // <— ✅ here's the pipe usage
      },
      onError(error) {
        console.error("Streaming error:", error);
        res.status(500).send("Internal Server Error");
      },
    });
  }

export default HandleRenderClient;
