
import * as fs from 'fs';
import { PageToTitle } from './helpers';
import { EXCLUDED } from './WalkDir';
import { MapProps, getAllFiles } from './MapFilesAndFolders';
import { getAllComponents } from './WalkDir';

const mapFiles = fs.readFileSync('packages/client/src/routes.json','utf8');
const output = JSON.parse(mapFiles);
      output.pages = {};

const pageRoutes: MapProps[] = getAllComponents();

 export async function run(){
    
    const traverse=(pages:MapProps[]) =>{
        pages.forEach((page:any)=>{
             if(!EXCLUDED.some((exclude)=>page.path?.includes(exclude))){
                const title = PageToTitle(page);
                  if(title) {
                    const pathname = page.path.replace(/\\/g,'/').replace(/\.js/g,'');
                          output.pages[pathname] = title;
                  }
             }

             if(page.children){
                traverse(page.children);
             }
        }) 
    }
       traverse([...pageRoutes]);
      await fs.writeFileSync('packages/client/src/routes.json', `${JSON.stringify(output, null, 2)}\n`);
}
