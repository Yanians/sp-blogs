import * as fs from 'fs';
import * as path from 'path';

export interface ComponentEntry {
  name?: string;
  path?: string;
  route?: string;
}

export const SRC_DIR = path.resolve(__dirname, '../../../client/src');

export const COMPONENT_EXTENSIONS = ['.js'];
export const EXCLUDED = [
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


 function walkDir(dir: string, base = ''): ComponentEntry[] {
  const entries: ComponentEntry[] = [];
  const dirEntries = fs.readdirSync(dir, { withFileTypes: true }); //Dirent:{name:paranetPath:path:}

  for (const entry of dirEntries) {
    const absPath = path.join(dir, entry.name); //absolute path
    /**
     * relative path if the parent folder is src/ 
     * then the relativePath is src/utils but it 
     * only shows the utils folder not included src folder
     **/
    const relPath = path.join(base, entry.name); 

    if (EXCLUDED.includes(entry.name)) continue;
 
    if (entry.isDirectory()) { //return a boolean
      entries.push(...walkDir(absPath, relPath));
      // console.log("triggere here...",contentOfEntries);
    } else if (
      COMPONENT_EXTENSIONS.includes(path.extname(entry.name)) &&
      !entry.name.startsWith('index')
    ) {
      const componentName = path.basename(entry.name, path.extname(entry.name));
      const route = `/${relPath.replace(path.extname(entry.name), '').replace(/\\/g, '/')}`;
      // console.log(route);
      entries.push({ name: componentName, path: `/${relPath}`, route });
    }
  }

  return entries;
}

export function getAllComponents(): ComponentEntry[] {
  const srcDir = path.join(SRC_DIR);
  return walkDir(srcDir);
}



