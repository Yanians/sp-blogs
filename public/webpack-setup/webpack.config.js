"use strict";
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
module.exports = {
    mode: 'development',
    entry: {
        index: {
            import: './src/index.js',
            dependOn: 'shared'
        },
        print: {
            import: './src/print.js',
            dependOn: 'shared'
        },
        shared: 'lodash'
    },
    devtool: 'inline-source-map',
    devServer: {
        static: {
            directory: './dist',
        },
        historyApiFallback: true,
        compress: true,
        hot: true,
        port: 3001,
        open: true,
    },
    plugins: [
        new CleanWebpackPlugin({ cleanStaleWebpackAssets: false }),
        new HtmlWebpackPlugin({
            title: 'Development',
        }),
    ],
    output: {
        filename: '[name].bundle.js',
        path: path.resolve(__dirname, 'dist'),
        publicPath: '/' // use for webpack middleware
    },
    optimization: {
        usedExports: true, //three shaking features
        moduleIds: 'deterministic',
        runtimeChunk: 'single',
        splitChunks: {
            cacheGroups: {
                vendor: {
                    test: /[\\/]node_modules[\\/]/,
                }
            }
        }
    },
    /**
     * in React projects adding sideEffects config
     * could be problematic
     */
    module: {
        rules: [
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader'],
            },
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource'
            },
            {
                test: /\.(woff|woff2|eot|ttf|otf)$/i,
                type: 'asset/resource',
            },
        ]
    },
    resolve: {
        fallback: {
            path: false,
        }
    }
};
