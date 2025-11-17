'use strict'

const path = require('path');
const fs = require('fs');
const getPublicUrlOrPath = require('./publicUrlOrPath');

// const appDirectory = fs.realpathSync(process.cwd());
const appDirectory = path.resolve(__dirname, '..','..');

console.log('FROM configENV:::::::::::',appDirectory);
const resolverPath = relativePath => path.resolve(appDirectory, relativePath);

const publicUrlOrPath = getPublicUrlOrPath(
  process.env.NODE_ENV === 'development',
  require(resolverPath('package.json')).homepage,
  process.env.PUBLIC_PATH
);

console.log('FROM publicUrlOrPath:::::',publicUrlOrPath);

// const buildPath = process.env.TRIAL_BUILD_PATH || 'build';

const moduleFileExtensions = [
  "web.mjs",
  "mjs",
  "web.js",
  "js",
  "web.ts",
  "ts",
  "web.tsx",
  "tsx",
  "json",
  "web.jsx",
  "jsx",
];

const resolverModule = (resolveFn, filePath) => {
  const extension = moduleFileExtensions.find(extension =>
    fs.existsSync(resolveFn(`${filePath}.${extension}`))
  );

  if (extension) {
    return resolveFn(`${filePath}.${extension}`);
  }
  return resolveFn(`${filePath}.js`);
};

function readEnvFile(file, type){
    if(!fs.existsSync(file)){
      throw new Error(
         `You specified ${type } in your env, but the file "${file }" can't be found.`
      )
    }
    return fs.readFileSync(file);
};

// we are in the root SP-BLOGS folder
module.exports = {
           dotenv: resolverPath('.env'),
       trialIndex: resolverModule(resolverPath, 'packages/trialClient/src/index'),
         trialSrc: resolverPath('packages/trialClient/src'),
       trialHhtml: resolverPath('packages/trialClient/template/index.html'),
       trialBuild: resolverPath('packages/trialClient/public'),
        clientSrc: resolverPath('packages/client/src'),
          appPath: resolverPath('.'),
        appPublic: resolverPath('public'),
          appDist: resolverPath('dist'),
     appPortfolio: resolverPath('dist'),
 trialPackageJson: resolverPath('packages/trialClient/package.json'),
   appPackageJson: resolverPath('package.json'),
      appJsConfig: resolverPath('jsconfig.json'),
       proxySetup: resolverPath('packages/client/src/setupProxy.js'),
      appTsConfig: resolverPath('tsconfig.json'),
    trialLockJson: resolverPath('package-lock.json'),
   appNodeModules: resolverPath('node_modules'),
         appIndex: resolverModule(resolverPath, 'packages/client/src/index'),
         imageDir: resolverPath('packages/client/src/public/static/images/'),
       trialCache: resolverPath('packages/trialClient/node_modules/.cache'),
  appWebpackCache: resolverPath('node_modules/.cache'),
         appBuild: resolverPath('public/build'),
appTsBuildInfoFile: resolverPath('node_modules/.cache/tsconfig.tsbuildinfo'),
moduleFileExtensions,
 publicUrlOrPath,
};

module.exports.moduleFileExtensions = moduleFileExtensions;