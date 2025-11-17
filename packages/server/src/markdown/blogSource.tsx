import * as fs from 'fs';
import * as path from 'path';
import mardownDirectives from "../extractorfile";
import { slugify } from '../utils/slugify';
import { BlogProps } from "../../../client/src/components/lib/signatureProps";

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

export const getBlogFilePaths = (ext = '.md') => {
    return fs.readdirSync(blogDir).filter((file)=>file.endsWith(ext));
}

export const getBlogPost = (filePath:string):BlogProps => {
    const { renderMarkdown, getContents, createRender, removeHeaders, removeFrontmatter, getTitle, getHeaders, render } = mardownDirectives;
            // const slug = filePath.replace(/\.md$/,'');
    const content = fs.readFileSync(path.join(blogDir, filePath),{encoding:'utf8'});

            const headers = getHeaders(content); // we only get the headers of all files and a form of an array
            const title = getTitle(content);
            // const outputRender = renderMarkdown(content);
            // console.log(headers);
      //  const blogPost:any = render(markdownRender);
    
            const renders = createRender({
              userLanguage:'en',
              // toc:headers,
                options:{
                  env:{
                    BLOGS_SERVER_ENV:'',
                  }
                }
            });   
    
       const outputRender = renders(content);
      //  const outputRender = getContents(content);
      //  console.log('))))))))))))))))))))))))))))))',outputRender);
        // console.log(outputRender);
       return {
          ...headers,
             title:slugify(title),
              // blogPost,
              outputRender,
            // outputRender,
          // slug,
       } as any;
}

 export const getAllBlogPost = () => {
  
  //  if (blogCache) return blogCache;

   const filePaths = getBlogFilePaths();
   const rawBlogPost = filePaths.map((name)=> getBlogPost(name))

   .sort((post1, post2)=> {
    
    if(post1.date && post2.date){
        return new Date(post1.date) > new Date(post2.date) ? -1 : 1;
    }

    if(post1.date && !post2.date){
        return 1;
    }
    return -1;
   });

   const allBlogPost = rawBlogPost.filter((post)=>!!post.title)
   const tagInfo:Record<string, number | undefined> = {};
   allBlogPost.forEach((post)=>{
    
    post.tags.forEach((tag)=> {
        if(!ALLOWED_TAGS.includes(tag)){
            throw new Error(`The tag "${tag}" in "${post.title}" was not whiteListed are you sure it is not a type ? `,)
        }
        tagInfo[tag] = (tagInfo[tag] || 0) + 1;
    });
   });   

   return {
    allBlogPost, // post with at least a title
    tagInfo,
   }
  //  return blogCache;
} 