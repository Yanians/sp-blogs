"use strict";
/**
 * DO NOT MODIFY
 * @Author Tres Paylas Signature
 * use both client and server bundler
 */
const webpack = require('webpack');
const path = require('path');
const TerserPlugin = require("terser-webpack-plugin");
const fs = require('fs');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin');
const CompressionPlugin = require("compression-webpack-plugin");
const createEnvironmentHash = require('./createHash');
const getBrowserTargets = require('./getBrowserTarget');
const ModuleScopePlugin = require('react-dev-utils/ModuleScopePlugin');
const getClientEnvironment = require('./environment');
const paths = require('./configEnv');
const aliases = require('./webpack.aliases');
const modules = require('./modules');
const reactRefreshRuntimeEntry = require.resolve('react-refresh/runtime');
const babelRuntimeEntry = require.resolve('@babel/preset-react');
// const getCSSModuleLocalIdent = require('react-dev-utils/getCSSModuleLocalIdent');
const reactRefreshWebpackPluginRuntimeEntry = require.resolve('@pmmmwh/react-refresh-webpack-plugin');
const ImageMinimizerPlugin = require('image-minimizer-webpack-plugin');
const babelRuntimeEntryHelpers = require.resolve('@babel/runtime/helpers/esm/assertThisInitialized', { paths: [babelRuntimeEntry] });
const babelRuntimeRegenerator = require.resolve('@babel/runtime/regenerator', {
    paths: [babelRuntimeEntry],
});
const workspaceRoot = path.join(process.cwd(), './src/blog/mdfiles');
const env = getClientEnvironment(paths.publicUrlOrPath.slice(0, -1));
const imageInlineSizeLimit = parseInt(process.env.IMAGE_INLINE_SIZE_LIMIT || '10000');
const useTypeScript = fs.existsSync(paths.appTsConfig);
const webpackDevClientEntry = require.resolve('react-dev-utils/webpackHotDevClient');
const reactRefreshOverlayEntry = require.resolve('react-dev-utils/refreshOverlayInterop');
module.exports = function (webpackEnv) {
    const isProduction = webpackEnv === 'production' ? 'production' : 'development';
    console.log('ENVIRONMENT:::::', isProduction);
    console.log('[DEBUG] appIndex:', paths.appIndex);
    console.log('[DEBUG] exists:', fs.existsSync(paths.appIndex)); //boolean
    return {
        context: paths.clientSrc, // ensures all relative paths work from 'packages/client'
        mode: isProduction === 'production' ? 'production' : 'development',
        target: isProduction === 'production' ? ['browserslist'] : ['web'],
        devtool: isProduction === 'production' ? 'source-map' : 'cheap-module-source-map',
        entry: isProduction === 'production' ? paths.appIndex.replace(/\.tsx?$/, '') : [
            'webpack-hot-middleware/client?path=/__webpack_hmr&timeout=20000',
            paths.appIndex
        ],
        watchOptions: {
            poll: 1000, // Use polling for reliable file detection
            ignored: /node_modules/,
        },
        devServer: {
            hot: isProduction === 'production' ? false : true,
        },
        cache: {
            type: 'filesystem',
            version: createEnvironmentHash(env.raw),
            cacheDirectory: paths.appWebpackCache,
            store: 'pack',
            buildDependencies: {
                defaultWebpack: ['webpack/lib/'],
                config: [__filename],
                tsconfig: [paths.appTsConfig].filter(f => fs.existsSync(f)),
            },
        },
        stats: 'errors-warnings',
        infrastructureLogging: {
            level: isProduction === 'production' ? 'none' : 'warn',
        },
        output: {
            filename: isProduction === 'production'
                ? '[name].cipher_tres_production.bundle.js'
                : '[name].cipher_tres_development.bundle.js',
            chunkFilename: isProduction === 'production'
                ? '[name].cipher_tres_production.chunk.js'
                : '[name].cipher_tres_development.chunk.js',
            path: paths.appBuild,
            publicPath: paths.publicUrlOrPath,
            pathinfo: true,
            clean: true,
            devtoolModuleFilenameTemplate: info => {
                const basePath = paths.clientSrc;
                // console.log('base path: ',basePath);
                const absPath = info.absoluteResourcePath;
                // console.log('Abs path:   ',absPath);
                if (isProduction === 'production') {
                    return path.relative(basePath, absPath).replace(/\\/g, '/');
                }
                else if (isProduction === 'development') {
                    return path.resolve(absPath).replace(/\\/g, '/');
                }
                // Fallback (should never hit if env is correct)
                return absPath;
                // devtoolModuleFilenameTemplate: info =>
                //   path.resolve(info.absoluteResourcePath).replace(/\\/g, '/'),
            },
            globalObject: 'this', //newly added nov 6, 2025
        },
        optimization: {
            minimize: isProduction === 'production' ? true : false,
            minimizer: [
                isProduction === 'production' ? new ImageMinimizerPlugin({
                    minimizer: {
                        implementation: ImageMinimizerPlugin.imageminGenerate,
                        filter: (source, sourcePath) => {
                            // Only compress certain file types (skip SVG if needed)
                            return /\.(jpe?g|png|webp|avif|gif)$/i.test(sourcePath);
                        },
                        options: {
                            severityError: isProduction === 'production' ? 'warning' : 'off', // Or 'off'
                            plugins: [
                                ['gifsicle', { interlaced: true }],
                                ['mozjpeg', { quality: 70 }],
                                ['pngquant', { quality: [0.6, 0.8] }],
                                ['webp', { quality: 75 }],
                                ['avif', { quality: 50 }],
                            ],
                        },
                    },
                }) : undefined,
                isProduction === 'production' ? new CssMinimizerPlugin() : undefined, // only used in production
                isProduction === 'production' ? new TerserPlugin({
                    parallel: 4,
                    terserOptions: {
                        parse: {
                            ecma: 8,
                        },
                        compress: {
                            ecma: 5,
                            warnings: false,
                            drop_console: isProduction === 'production' ? true : false, // optional: remove console.logs
                            comparisons: false,
                            inline: 2
                        },
                        mangle: {
                            safari10: true,
                        },
                        format: {
                            ecma: 5,
                            ascii_only: true,
                            comments: isProduction === 'production' ? false : true, // remove all comments
                        },
                    }
                }) : undefined, // only used in production
            ],
            // moduleIds:'deterministic',
            // usedExports: false,
            splitChunks: {
                usedExports: true, // Enables tree shaking
                chunks: 'all',
                name: isProduction,
                minSize: 20000, // Minimum size for a chunk
                maxSize: 500000, // Try to keep chunks below 500KB
                cacheGroups: {
                    vendors: {
                        test: /[\\/]node_modules[\\/]/,
                        name: 'vendors',
                        chunks: 'all',
                        enforce: true,
                        reuseExistingChunk: true,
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
            modules: ['node_modules', paths.appNodeModules].concat(modules.additionalModulePaths || []),
            extensions: paths.moduleFileExtensions
                .map(ext => `.${ext}`)
                .filter(ext => useTypeScript || !ext.includes('ts')),
            mainFields: ['browser', 'module', 'main'], // 👈 this line is critical
            plugins: [
                isProduction === 'production' ? undefined : new ModuleScopePlugin(paths.clientSrc, [
                    paths.appPackageJson,
                    reactRefreshOverlayEntry,
                    reactRefreshRuntimeEntry,
                    reactRefreshWebpackPluginRuntimeEntry,
                    babelRuntimeEntry,
                    babelRuntimeEntryHelpers,
                    babelRuntimeRegenerator,
                ]),
                new TsconfigPathsPlugin({ configFile: path.resolve(__dirname, paths.appTsConfig) }),
            ],
            alias: { ...aliases, 'axios': require.resolve('axios'), },
        },
        module: {
            strictExportPresence: true, //newly added nov 6, 2025
            rules: [
                //  { parser: { requireEnsure: false } }, //newly added nov 6, 2025
                {
                    test: /\.md$/,
                    exclude: /node_modules/,
                    oneOf: [
                        {
                            resourceQuery: /@loader\/@marking/,
                            use: [
                                {
                                    loader: require.resolve('../extractorfile/loader.js'),
                                    options: {
                                        workspaceRoot,
                                        gfm: true,
                                        breaks: true,
                                        smartLists: true,
                                        smartypants: true,
                                        highlight(code, lang) {
                                            const hljs = require('highlight.js');
                                            return hljs.highlightAuto(code, [lang]).value;
                                        },
                                    },
                                },
                            ],
                        },
                    ],
                },
                {
                    test: /\.(ts|tsx|js|jsx)$/,
                    include: paths.clientSrc,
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
                            plugins: [
                                !isProduction && require.resolve('react-refresh/babel')
                            ].filter(Boolean),
                        },
                    },
                },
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
                        isProduction === 'production'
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
                        {
                            loader: 'file-loader',
                            options: { name: 'static/media/[name].[hash].[ext]' },
                        },
                    ],
                },
                {
                    test: /\.(png|jpe?g|gif|avif|woff2?|eot|ttf|otf)$/,
                    type: 'asset',
                    parser: { dataUrlCondition: { maxSize: imageInlineSizeLimit } },
                    generator: { filename: 'static/media/[name].[hash][ext]' },
                },
            ],
        },
        plugins: [
            isProduction === 'production' ? new CleanWebpackPlugin({ cleanStaleWebpackAssets: false }) : undefined,
            new webpack.DefinePlugin(env.stringified),
            isProduction === 'production' ? new CompressionPlugin({
                algorithm: "gzip",
                test: /\.(js|css|html|svg)$/,
                threshold: 10240, // only compress files > 10kb
                minRatio: 0.8,
            }) : undefined,
            isProduction === 'production' ? undefined : new webpack.HotModuleReplacementPlugin(),
            isProduction === 'production' ? undefined : new ReactRefreshWebpackPlugin({
                overlay: {
                    entry: webpackDevClientEntry,
                    module: reactRefreshOverlayEntry,
                    sockIntegration: false,
                }
            }),
            new MiniCssExtractPlugin({
                filename: 'static/css/[name].[contenthash:8].css',
                chunkFilename: 'static/css/[name].[contenthash:8].chunk.css',
            }),
        ].filter(Boolean),
    };
};
