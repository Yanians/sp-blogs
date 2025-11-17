"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllBlogPost = exports.getBlogPost = exports.getBlogFilePaths = void 0;
const tslib_1 = require("tslib");
const fs = tslib_1.__importStar(require("fs"));
const path = tslib_1.__importStar(require("path"));
const extractorfile_1 = tslib_1.__importDefault(require("../extractorfile"));
const slugify_1 = require("../utils/slugify");
const blogDir = path.join(__dirname, '../../../client/src/blog/mdfiles');
const ALLOWED_TAGS = [
    'NODEJS',
    'TOOLING',
    'AI',
    'CSS',
    'HTML-CSS',
    'REACT-HOOKS',
    'PHP',
    '3D',
    'CSS-SVG',
    'JAVASCRIPT',
    'WEB',
    'LATEST-TRENDS',
    'SERVERSIDE',
];
const getBlogFilePaths = (ext = '.md') => {
    return fs.readdirSync(blogDir).filter((file) => file.endsWith(ext));
};
exports.getBlogFilePaths = getBlogFilePaths;
const getBlogPost = (filePath) => {
    const { renderMarkdown, getContents, createRender, removeHeaders, removeFrontmatter, getTitle, getHeaders, render } = extractorfile_1.default;
    // const slug = filePath.replace(/\.md$/,'');
    const content = fs.readFileSync(path.join(blogDir, filePath), { encoding: 'utf8' });
    const headers = getHeaders(content); // we only get the headers of all files and a form of an array
    const title = getTitle(content);
    // const outputRender = renderMarkdown(content);
    // console.log(headers);
    //  const blogPost:any = render(markdownRender);
    const renders = createRender({
        userLanguage: 'en',
        // toc:headers,
        options: {
            env: {
                BLOGS_SERVER_ENV: '',
            }
        }
    });
    const outputRender = renders(content);
    //  const outputRender = getContents(content);
    //  console.log('))))))))))))))))))))))))))))))',outputRender);
    // console.log(outputRender);
    return {
        ...headers,
        title: (0, slugify_1.slugify)(title),
        // blogPost,
        outputRender,
        // outputRender,
        // slug,
    };
};
exports.getBlogPost = getBlogPost;
const getAllBlogPost = () => {
    //  if (blogCache) return blogCache;
    const filePaths = (0, exports.getBlogFilePaths)();
    const rawBlogPost = filePaths.map((name) => (0, exports.getBlogPost)(name))
        .sort((post1, post2) => {
        if (post1.date && post2.date) {
            return new Date(post1.date) > new Date(post2.date) ? -1 : 1;
        }
        if (post1.date && !post2.date) {
            return 1;
        }
        return -1;
    });
    const allBlogPost = rawBlogPost.filter((post) => !!post.title);
    const tagInfo = {};
    allBlogPost.forEach((post) => {
        post.tags.forEach((tag) => {
            if (!ALLOWED_TAGS.includes(tag)) {
                throw new Error(`The tag "${tag}" in "${post.title}" was not whiteListed are you sure it is not a type ? `);
            }
            tagInfo[tag] = (tagInfo[tag] || 0) + 1;
        });
    });
    return {
        allBlogPost, // post with at least a title
        tagInfo,
    };
    //  return blogCache;
};
exports.getAllBlogPost = getAllBlogPost;
