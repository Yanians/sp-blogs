"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pascalCase = pascalCase;
exports.PageToTitle = PageToTitle;
const tslib_1 = require("tslib");
const upperFirst_1 = tslib_1.__importDefault(require("lodash/upperFirst"));
const camelCase_1 = tslib_1.__importDefault(require("lodash/camelCase"));
function pascalCase(str) {
    return (0, upperFirst_1.default)((0, camelCase_1.default)(str));
}
function titleize(hyphenedString) {
    return (0, upperFirst_1.default)(hyphenedString.split('-').join(' '));
}
function PageToTitle(page) {
    if (page.name === false) {
        return null;
    }
    if (page.name) {
        return pascalCase(page.name);
    }
    const path = page.name || page.path;
    const name = path?.replace(/.*\//, '').replace('react-', '').replace(/\..*/, '');
    console.log('from PageToTitle: ', name);
    // TODO remove post migration
    if (path?.includes('/components/')) {
        return titleize(name);
    }
    // TODO support more than React component API (PascalCase)
    if (path?.includes('/blog/')) {
        return name.startsWith('use') ? (0, camelCase_1.default)(name) : pascalCase(name);
    }
    return titleize(name);
}
