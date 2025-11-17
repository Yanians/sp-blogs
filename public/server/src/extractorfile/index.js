"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const parseMarkDown_mjs_1 = require("./parseMarkDown.mjs");
const prepareMarkdown_js_1 = tslib_1.__importDefault(require("./prepareMarkdown.js"));
// import data,{ getAllBlogPost } from './loader.mjs';
// const { allPost, }= Loader();
exports.default = {
    createRender: parseMarkDown_mjs_1.createRender,
    // allPost,
    // data,
    // getAllBlogPost,
    removeHeaders: parseMarkDown_mjs_1.removeHeaders,
    renderMarkdown: parseMarkDown_mjs_1.renderMarkdown,
    render: parseMarkDown_mjs_1.render,
    removeFrontmatter: parseMarkDown_mjs_1.removeFrontmatter,
    escape: parseMarkDown_mjs_1.escape,
    getHeaders: parseMarkDown_mjs_1.getHeaders,
    getTitle: parseMarkDown_mjs_1.getTitle,
    prepareMarkdown: prepareMarkdown_js_1.default,
    getContents: parseMarkDown_mjs_1.getContents,
    getDescription: parseMarkDown_mjs_1.getDescription,
    renderInline: parseMarkDown_mjs_1.renderInline
};
