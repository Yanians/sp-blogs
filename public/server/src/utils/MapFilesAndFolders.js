"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllFiles = getAllFiles;
const tslib_1 = require("tslib");
const fs = tslib_1.__importStar(require("fs"));
const path = tslib_1.__importStar(require("path"));
const WalkDir_1 = require("./WalkDir");
const ROUTE_DIR = ['blog', 'components', 'routes']; // only on this folder specific
const mapFilesAndFolders = (dir, basename = '') => {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    return entries
        .filter((entry) => !WalkDir_1.COMPONENT_EXTENSIONS.includes(entry.name))
        .map((entry) => {
        const fullPath = path.join(dir, entry.name);
        const relPath = path.join(basename, entry.name);
        const route = `/${relPath.replace(path.extname(entry.name), '').replace(/\\/g, '/')}`;
        if (ROUTE_DIR.includes(entry.name)) {
            if (entry.isDirectory()) {
                return {
                    name: entry.name.replace(/.js/g, ''),
                    path: route,
                    children: mapFilesAndFolders(fullPath)
                };
            }
        }
        const name = entry.name.replace(/.js/g, '');
        const paths = entry.path.replace(/\\/g, '/');
        const wholeRoutes = `/${route}${paths}`;
        return { name, path: route };
    });
};
function getAllFiles() {
    const srcDir = path.join(WalkDir_1.SRC_DIR); //path.resolve
    return mapFilesAndFolders(srcDir);
}
/**
 * output of this function is
 * "name": "components",
    "path": "C:\\Users\\Tres Paylas\\Documents\\sp-blogs\\public\\client\\src\\components",
    "children": [
      {
        "name": "animate",
        "path": "C:\\Users\\Tres Paylas\\Documents\\sp-blogs\\public\\client\\src\\components\\animate"
      },
 */ 
