
import * as React from 'react';
import upperFirst from 'lodash/upperFirst';
import camelCase from 'lodash/camelCase';

export interface Page {
  pathname?: string;
  path?:string;
  query?: object;
  name?:string | false;
  subheader?: string;
  title?: string | false;
}

export function pascalCase(str: string) {
  return upperFirst(camelCase(str));
}

function titleize(hyphenedString: string): string {
  return upperFirst(hyphenedString.split('-').join(' '));
}

export function PageToTitle(page: Page): string | null {
  if (page.name === false) {
    return null;
  }

  if (page.name) {
   return pascalCase(page.name);
  }

  const path = page.name || page.path;
  const name:any = path?.replace(/.*\//, '').replace('react-', '').replace(/\..*/, '');
console.log('from PageToTitle: ', name);
  // TODO remove post migration
  if (path?.includes('/components/')) {
    return titleize(name);
  }

  // TODO support more than React component API (PascalCase)
  if (path?.includes('/blog/')) {
    return name.startsWith('use') ? camelCase(name) : pascalCase(name);
  }

  return titleize(name);
}