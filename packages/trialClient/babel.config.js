const bpmr = require('babel-plugin-module-resolver');
const fse = require('fs-extra');
const path = require('path');

function resolvePath(sourcePath, currentFile, opts) {
  if (sourcePath === 'packages/trialClient/src') {
    const base = currentFile.substring(__dirname.length).slice(0, -3);
    return `${__dirname}/packages/trialClient/src/${base}/`;
  }

  return bpmr.resolvePath(sourcePath, currentFile, opts);
}

// const alias = {
//   '@treasury': path.resolve(__dirname, 'packages/client/src/mui-treasury/layout-core-v5/'),
//   '@lib': path.resolve(__dirname, 'packages/client/src/components/lib/'),
//   '@routes': path.resolve(__dirname, 'packages/client/src/routes/'),
//   '@loader/marking': path.resolve(__dirname, 'packages/extractorfile/index.js'),
//   '@treasury-center': path.resolve(__dirname, 'packages/client/src/mui-treasury/'),
//   '@client': path.resolve(__dirname, 'packages/client/src'),  // Alias for the client folder
//   '@imagedir': path.resolve(__dirname, 'packages/client/pulic/static/images'),
//   '@marking': path.resolve(__dirname, 'packages/extractorfile/'),  // Alias for markdown extractor files
// };

// const { version: transformRuntimeVersion } = fse.readJSONSync(
//   require.resolve('@babel/runtime-corejs2/package.json')
// );

module.exports = function(api) {
 const isDev = api.env('development');
  const isTest = api.env('test');
  api.cache(true);
  return {
  presets: [
    // ["@babel/preset-env", {
    //   "targets": { "esmodules": true }, // Use the targets that you was already using
    //   "bugfixes": true // will be default in Babel 8
    // }],
    [
      '@babel/preset-env', // ECMAScript features 
      {
         targets: isTest ? { node: 'current' } :  '> 0.25%, not dead',
         useBuiltIns: "usage",
         corejs: 3
      },
    ],
    [
      '@babel/preset-react', // JSX/React support
      {
        runtime: 'automatic', // React 17 JSX transform
      },
    ],
    '@babel/preset-typescript', // TypeScript support
  ],
  "sourceMaps": true,
  plugins: [
     require.resolve('react-refresh/babel'),
    ["@babel/plugin-transform-runtime", {
       corejs:false, 
       helpers:true,
       regenerator: true,
       useESMudules: !isTest, 
      }], // ✅ Correct placement
      //  '@babel/plugin-syntax-dynamic-import',
        // ["@babel/plugin-transform-private-property-in-object", { loose: true }],
        // ['@babel/plugin-proposal-decorators', { legacy: true,loose:true }],
        // ['@babel/plugin-proposal-class-properties', { loose: true }],
    [
      'babel-plugin-module-resolver',
      {
        // alias:{
        //   ...alias,
        // },
        transformFunctions: ['require', 'require.context'],
        resolvePath,
        extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
      },
    ],
  ].filter(Boolean),
  ignore: [/@babel[\\|/]runtime/], // Fix for Windows issue
  env: {
    production: {
      plugins: [
        '@babel/plugin-transform-react-constant-elements',
        ['babel-plugin-transform-react-remove-prop-types', { mode: 'remove' }],
      ],
    },
  },
};
}
