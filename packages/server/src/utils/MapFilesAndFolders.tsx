
import * as fs from 'fs';
import * as path from 'path';
import * as React from 'react';

import { COMPONENT_EXTENSIONS, SRC_DIR } from './WalkDir';

export interface MapProps {
  name?:string;
  path?:string;
  route?:string;
  children?:MapProps[];
}

const ROUTE_DIR = ['blog','components','routes']; // only on this folder specific

 const mapFilesAndFolders = (dir: string,basename =''):MapProps[] => {

  const entries = fs.readdirSync(dir, { withFileTypes: true });

  return entries
    .filter((entry) => !COMPONENT_EXTENSIONS.includes(entry.name))
    .map((entry) => {
      const fullPath = path.join(dir, entry.name);          
       const relPath = path.join(basename, entry.name);
         const route = `/${relPath.replace(path.extname(entry.name), '').replace(/\\/g, '/')}`;
        if(ROUTE_DIR.includes(entry.name)){
            if(entry.isDirectory()){
                
                return { 
                    name: entry.name.replace(/.js/g,''), 
                    path: route,
                    children:mapFilesAndFolders(fullPath)
                }
            }
        }

        const name = entry.name.replace(/.js/g,'');
          const paths = entry.path.replace(/\\/g,'/');        
          const wholeRoutes = `/${route}${paths}`;
      return { name, path:route};
    });
};

export function getAllFiles(): MapProps[]{
 const srcDir = path.join(SRC_DIR); //path.resolve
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