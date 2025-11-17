/**
 * DO NOT MODIFY
 * @Author Tres Paylas Signature
 * use both client and server bundler
 */

const webpack = require('webpack');
const path = require('path');
const TerserPlugin = require("terser-webpack-plugin");
const HtmlWebpackPlugin = require('html-webpack-plugin');
const fs = require('fs');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin');
const CompressionPlugin = require("compression-webpack-plugin");
const createEnvironmentHash = require('../client/createHash');
const getBrowserTargets = require('../client/getBrowserTarget');
const ModuleScopePlugin = require('react-dev-utils/ModuleScopePlugin');
const getClientEnvironment = require('../client/environment');
const paths = require('../client/configEnv');
const aliases = require('../client/webpack.aliases');
const modules = require('../client/modules');

const reactRefreshRuntimeEntry = require.resolve('react-refresh/runtime');
const babelRuntimeEntry = require.resolve('@babel/preset-react');
// const getCSSModuleLocalIdent = require('react-dev-utils/getCSSModuleLocalIdent');
const reactRefreshWebpackPluginRuntimeEntry = require.resolve(
  '@pmmmwh/react-refresh-webpack-plugin'
);

const ImageMinimizerPlugin = require('image-minimizer-webpack-plugin')

const babelRuntimeEntryHelpers = require.resolve(
  '@babel/runtime/helpers/esm/assertThisInitialized',
  { paths: [babelRuntimeEntry] }
);

const babelRuntimeRegenerator = require.resolve('@babel/runtime/regenerator', {
  paths: [babelRuntimeEntry],
});

// const workspaceRoot = path.join(process.cwd(), './src/blog/mdfiles');
const env = getClientEnvironment(paths.publicUrlOrPath.slice(0, -1));
const imageInlineSizeLimit = parseInt(process.env.IMAGE_INLINE_SIZE_LIMIT || '10000');
const useTypeScript = fs.existsSync(paths.appTsConfig);

const webpackDevClientEntry = require.resolve(
  'react-dev-utils/webpackHotDevClient'
);
const reactRefreshOverlayEntry = require.resolve(
  'react-dev-utils/refreshOverlayInterop'
);

module.exports = function(webpackEnv) {

  const production = webpackEnv === 'production' // this is the right approach
  console.log('DEVELOPMENT:::::',production);
  console.log('[DEBUG] appIndex:', paths.trialIndex);
  console.log('[DEBUG] exists:', fs.existsSync(paths.trialIndex)); //boolean
  
  return {
    target: production ? ['browserslist'] : ['web'],
     stats: 'errors-warnings',
   context: paths.trialSrc, // ensures all relative paths work from 'packages/client'
      mode: production ? 'production' : 'development',
   devtool: production ? 'source-map' : 'cheap-module-source-map',
     entry: production ? paths.trialIndex.replace(/\.tsx?$/, '') : [
      'webpack-hot-middleware/client?path=/__webpack_hmr&timeout=20000',
      paths.trialIndex
   ],
    watchOptions: {
      aggregateTimeout: 200,
      poll: 1000, // Use polling for reliable file detection
      ignored: /node_modules/,
    },

  cache: {
    type: 'filesystem',
    version:createEnvironmentHash(env.raw),
    cacheDirectory: paths.trialCache,
    store:'pack',
     buildDependencies: {
        defaultWebpack: ['webpack/lib/'],
        config: [__filename],
        tsconfig: [paths.appTsConfig].filter(f =>
          fs.existsSync(f)
        ),
      },
  },

  infrastructureLogging: {
    level: production ? 'none' : 'warn',
  },

  output: {
    filename: production 
    ? '[name].cipher_tres_production.bundle.js' 
    : '[name].cipher_tres_development.bundle.js',

    chunkFilename: production
        ? '[name].cipher_tres_production.chunk.js' 
        : '[name].cipher_tres_development.chunk.js',
    path: paths.trialBuild,
    publicPath: paths.publicUrlOrPath,
    pathinfo: true,
    clean: true,
     devtoolModuleFilenameTemplate: info => {
        const basePath = paths.trialSrc;
        // console.log('base path: ',basePath);
        const absPath = info.absoluteResourcePath;
        // console.log('Abs path:   ',absPath);
      if (production) {
        return path.relative(basePath, absPath).replace(/\\/g, '/');
      } else if (!production) {
        return path.resolve(absPath).replace(/\\/g, '/');
      }
  // Fallback (should never hit if env is correct)
    return absPath;
    // devtoolModuleFilenameTemplate: info =>
    //   path.resolve(info.absoluteResourcePath).replace(/\\/g, '/'),
  },
         library: 'webpackNumbers', // newly added as of Nov 15, 2025
   libraryTarget: 'umd', // newly added as of Nov 15, 2025
    globalObject: 'this',//newly added nov 6, 2025
},
 externals: {
      lodash: {
        commonjs: 'lodash',
        commonjs2: 'lodash',
        amd: 'lodash',
        root: '_',
      },
    },
  optimization: {
    minimize: production ? true : false,
     minimizer:[
            !production && new ImageMinimizerPlugin({
              minimizer: {
                implementation: ImageMinimizerPlugin.imageminGenerate,
                 filter: (source, sourcePath) => {
                    // Only compress certain file types (skip SVG if needed)
                    return /\.(jpe?g|png|webp|avif|gif)$/i.test(sourcePath);
                 },
                options: {
                   severityError: production ? 'warning' : 'off', // Or 'off'
                  plugins: [
                    ['gifsicle', { interlaced: true }],
                    ['mozjpeg', { quality: 70 }],
                    ['pngquant', { quality: [0.6, 0.8] }],
                    ['webp', { quality: 75 }],
                    ['avif', { quality: 50 }],
                  ],
                },
              },
            }),
            !production && new CssMinimizerPlugin(), // only used in production
            !production && new TerserPlugin({
               parallel:4,
                terserOptions: {
                  parse:{
                   ecma:8,
                  },
                  compress: {
                    ecma:5,
                    warnings:false,
                    drop_console: production ? true : false, // optional: remove console.logs
                    comparisons:false,
                    inline:2
                  },
                  mangle:{
                    safari10: true,
                  },
                  format: {
                  ecma:5,
                   ascii_only: true,
                    comments: production ? false : true, // remove all comments
                  },
                }   
            }), // only used in production
          ],
    // moduleIds:'deterministic',
    // usedExports: false,

    splitChunks: {
      usedExports: true, // Enables tree shaking
      chunks: 'all',
      name:production ? 'production':'development',
      minSize: 20000, // Minimum size for a chunk
      maxSize: 500000, // Try to keep chunks below 500KB
      cacheGroups:{
         vendors: {
              test: /[\\/]node_modules[\\/]/,
              name: 'vendors',
              chunks: 'all',
              enforce:true,
              reuseExistingChunk:true,
            },
          muiVendor: {
            test: /[\\/]node_modules[\\/](@mui|@emotion)[\\/]/,
            name: 'mui-vendors',
            chunks: 'all',
            enforce: true,
            reuseExistingChunk: true,
            priority: 15,
          },
          reactVendor: {
            test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
            name: 'react-vendors',
            chunks: 'all',
            priority: 20,
          },
           defaultVendors: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
            priority: 10,
          },
          default: {
            minChunks: 2,
            reuseExistingChunk: true,
            priority: -10,
          },
      },
    },
    runtimeChunk: {
        name: entrypoint => `runtime-${entrypoint.name}`,
      },      
  },

  resolve: {
    modules: ['node_modules', paths.appNodeModules].concat(
      modules.additionalModulePaths || [],
    ),
    extensions: paths.moduleFileExtensions
        .map(ext => `.${ext}`)
        .filter(ext => useTypeScript || !ext.includes('ts')),
     fallback:{
     process:false,
     },
     mainFields: ['browser', 'module', 'main'], // 👈 this line is critical
    plugins: [
       !production && new ModuleScopePlugin(paths.clientSrc, [
            paths.appPackageJson,
            reactRefreshOverlayEntry,
            reactRefreshRuntimeEntry,
            reactRefreshWebpackPluginRuntimeEntry,
            babelRuntimeEntry,
            babelRuntimeEntryHelpers,
            babelRuntimeRegenerator,
          ]),
       new TsconfigPathsPlugin({ configFile:path.resolve(__dirname, paths.appTsConfig )  }),
    ],
    alias: { ...aliases, 'axios': require.resolve('axios'), },
  },
  
  module: {
    strictExportPresence: true, //newly added nov 6, 2025
    rules: [
      //  { parser: { requireEnsure: false } }, //newly added nov 6, 2025
      // {
      //   test: /\.md$/,
      //   exclude: /node_modules/,
      //   oneOf: [
      //     {
      //       resourceQuery: /@loader\/@marking/,
      //       use: [
      //         {
      //           loader: require.resolve('../extractorfile/loader.js'),
      //           options: {
      //             workspaceRoot,
      //             gfm: true,
      //             breaks: true,
      //             smartLists: true,
      //             smartypants: true,
      //             highlight(code, lang) {
      //               const hljs = require('highlight.js');
      //               return hljs.highlightAuto(code, [lang]).value;
      //             },
      //           },
      //         },
      //       ],
      //     },
      //   ],
      // },
    {
      oneOf:[
       {
              test: [/\.avif$/],
              loader: require.resolve('url-loader'),
              options: {
                limit: imageInlineSizeLimit,
                mimetype: 'image/avif',
                name: 'static/media/[name].[hash:8].[ext]',
              },
        },
       {
            test: /\.(png|jpg|gif|jpeg)$/i,
             use:[
               {
                loader:require.resolve('url-loader'),
                options:{
                  limit:imageInlineSizeLimit,
                  name:'static/media/[name].[hash:8].[ext]',
                }
               }
             ],
       },
      {
        test: /\.(ts|tsx|js|jsx)$/,
        include: paths.trialSrc,
        exclude: /node_modules/,
         resolve: {
          fullySpecified: false
        },
        use: {
          loader: 'babel-loader',
          options: {
             cacheDirectory: true,
            presets: [
              ['@babel/preset-env', {
                targets: getBrowserTargets(),
                useBuiltIns: 'entry',
                corejs: 3,
              }],
              ['@babel/preset-react', { runtime: 'automatic' }],
              '@babel/preset-typescript',
            ],
            /**
             * @plugin  only enable react-refresh/babel in production
             * otherwise webpack will fail to build in production
             */
            plugins:[
               !production && require.resolve('react-refresh/babel')
            ].filter(Boolean),
          },
        },
      },
      //  {
      //   test: /\.(ts|tsx)$/,
      //   use: "babel-loader", // or ts-loader
      //   exclude: /node_modules/,
      // },
      // {
      //   test: /\.tsx?$/,
      //   use: "ts-loader",
      //   exclude: /node_modules/
      // },
      // Enable source maps for debugging
      {
        enforce: 'pre',
        test: /\.js$/,
        exclude: [/node_modules/, /@babel(?:\/|\\{1,2})runtime/],
        loader: 'source-map-loader',
      },
      {
        test: /\.css$/,
        use: [
          production
          ? MiniCssExtractPlugin.loader 
          : 'style-loader', 'css-loader', 'postcss-loader'
        ],
      },
      {
        test: /\.svg$/,
        // issuer: /\.[jt]sx?$/,
        issuer: { and: [/\.(ts|tsx|js|jsx|md|mdx)$/] },
        use: [
          {
            loader: '@svgr/webpack',
            options: {
              prettier: false,
              svgo: false,
              svgoConfig: { plugins: [{ removeViewBox: false }] },
              titleProp: true,
              ref: true,
            },
          },
        ],
      },
      //  {
      //       test: /\.(png|jpe?g|gif|svg)$/i,
      //       type: 'asset/resource', // replaces file-loader
      //       generator: {
      //         filename: 'images/[name][hash][ext][query]',
      //       },
      //  },
      /**
       * This is for webpack 5 version
       */
      {
        test: /\.(png|jpe?g|gif|avif|woff2?|eot|ttf|otf)$/,
        type: 'asset',
        parser: { dataUrlCondition: { maxSize: imageInlineSizeLimit } },
        generator: { filename: 'static/media/[name].[hash][ext]' },
      },
      /**
       * this is for webpack 4 version
       */
      //  {
      //         loader: require.resolve('file-loader'),
      //         exclude: [/\.(js|mjs|jsx|ts|tsx)$/, /\.html$/, /\.json$/],
      //         options: {
      //           name: 'static/media/[name].[hash:8].[ext]',
      //         },
      //  },
      // {
      //    test: /\.(png|jpeg|gif|jpg)$/i,
      //   loader: 'file-loader',
      //   options: {
      //     // context:'trial',
      //     // emitFile:false,
      //     // name: '[path][name].[ext]',
      //     name(resourcePath, resourceQuery){
      //       if(process.env.NODE_ENV === 'development'){
      //          return '[path][name].[ext]';
      //       }
      //         return '[contenthash].[ext]';
      //     },
      //     outputPath: (url, resourcePath, context) => {
      //       // `resourcePath` is original absolute path to asset
      //       // `context` is directory where stored asset (`rootContext`) or `context` option

      //       // To get relative path you can use
      //       // const relativePath = path.relative(context, resourcePath);

      //       if (/my-custom-image\.png/.test(resourcePath)) {
      //         return `other_output_path/${url}`;
      //       }

      //       if (/images/.test(context)) {
      //         return `image_output_path/${url}`;
      //       }

      //       return `output_path/${url}`;
      //     },
      //     publicPath: (url, resourcePath, context) => {
      //       // `resourcePath` is original absolute path to asset
      //       // `context` is directory where stored asset (`rootContext`) or `context` option

      //       // To get relative path you can use
      //       // const relativePath = path.relative(context, resourcePath);

      //       if (/my-custom-image\.png/.test(resourcePath)) {
      //         return `other_public_path/${url}`;
      //       }

      //       if (/images/.test(context)) {
      //         return `image_output_path/${url}`;
      //       }

      //       return `public_path/${url}`;
      //     },
      //      postTransformPublicPath: (p) => `__webpack_public_path__ + ${p}`,
      //    },
      //  }
     ],
    } 
  ] 
},
  
  plugins: [
         new CleanWebpackPlugin({ cleanStaleWebpackAssets: false }), 
         !production && new HtmlWebpackPlugin({
            minify:{
              collapseWhitespace:true,
            },
            inject: 'body',
             title: 'trial react setup & MUI development',
          template: paths.trialHhtml,
         }),
      new webpack.DefinePlugin(env.stringified),

      !production && new CompressionPlugin({
            algorithm: "gzip",
            test: /\.(js|css|html|svg)$/,
            threshold: 10240, // only compress files > 10kb
            minRatio: 0.8,
          }),
     !production && new webpack.HotModuleReplacementPlugin(),
     !production && new ReactRefreshWebpackPlugin(
        {
        overlay: {
          entry:webpackDevClientEntry,
          // module:reactRefreshOverlayEntry,
          // sockIntegration: "wps",
        }
       }
    ),
     new MiniCssExtractPlugin({
        filename: 'static/css/[name].[contenthash:8].css',
        chunkFilename: 'static/css/[name].[contenthash:8].chunk.css',
      }),
  ].filter(Boolean),
  performance:false,
  devServer: {
      static: {
        directory:path.resolve(__dirname,'public'),
      },
      historyApiFallback: true,
      compress:true,
      hot:!production,
      port: 3001,
      open:true,
      },
    };
}