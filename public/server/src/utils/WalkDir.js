"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EXCLUDED = exports.COMPONENT_EXTENSIONS = exports.SRC_DIR = void 0;
exports.getAllComponents = getAllComponents;
const tslib_1 = require("tslib");
const fs = tslib_1.__importStar(require("fs"));
const path = tslib_1.__importStar(require("path"));
exports.SRC_DIR = path.resolve(__dirname, '../../../client/src');
exports.COMPONENT_EXTENSIONS = ['.js'];
exports.EXCLUDED = [
    'layout',
    'mui-treasury',
    'scripts',
    'redux',
    'authentication',
    'utils',
    'treeView',
    'mdfiles',
    'animate',
    'dashboard'
];
function walkDir(dir, base = '') {
    const entries = [];
    const dirEntries = fs.readdirSync(dir, { withFileTypes: true }); //Dirent:{name:paranetPath:path:}
    for (const entry of dirEntries) {
        const absPath = path.join(dir, entry.name); //absolute path
        /**
         * relative path if the parent folder is src/
         * then the relativePath is src/utils but it
         * only shows the utils folder not included src folder
         **/
        const relPath = path.join(base, entry.name);
        if (exports.EXCLUDED.includes(entry.name))
            continue;
        if (entry.isDirectory()) { //return a boolean
            entries.push(...walkDir(absPath, relPath));
            // console.log("triggere here...",contentOfEntries);
        }
        else if (exports.COMPONENT_EXTENSIONS.includes(path.extname(entry.name)) &&
            !entry.name.startsWith('index')) {
            const componentName = path.basename(entry.name, path.extname(entry.name));
            const route = `/${relPath.replace(path.extname(entry.name), '').replace(/\\/g, '/')}`;
            // console.log(route);
            entries.push({ name: componentName, path: `/${relPath}`, route });
        }
    }
    return entries;
}
function getAllComponents() {
    const srcDir = path.join(exports.SRC_DIR);
    return walkDir(srcDir);
}
