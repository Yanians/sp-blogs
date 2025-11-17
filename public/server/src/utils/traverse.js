"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.run = run;
const tslib_1 = require("tslib");
const fs = tslib_1.__importStar(require("fs"));
const helpers_1 = require("./helpers");
const WalkDir_1 = require("./WalkDir");
const WalkDir_2 = require("./WalkDir");
const mapFiles = fs.readFileSync('packages/client/src/routes.json', 'utf8');
const output = JSON.parse(mapFiles);
output.pages = {};
const pageRoutes = (0, WalkDir_2.getAllComponents)();
async function run() {
    const traverse = (pages) => {
        pages.forEach((page) => {
            if (!WalkDir_1.EXCLUDED.some((exclude) => page.path?.includes(exclude))) {
                const title = (0, helpers_1.PageToTitle)(page);
                if (title) {
                    const pathname = page.path.replace(/\\/g, '/').replace(/\.js/g, '');
                    output.pages[pathname] = title;
                }
            }
            if (page.children) {
                traverse(page.children);
            }
        });
    };
    traverse([...pageRoutes]);
    await fs.writeFileSync('packages/client/src/routes.json', `${JSON.stringify(output, null, 2)}\n`);
}
