require('source-map-support/register');
const path = require('path');
const fs = require('fs-extra');
// const bfj = require('bfj');
const webpack = require('webpack');
const chalk = require('react-dev-utils/chalk');
const paths = require('./packages/client/configEnv');
const configFactory = require('./packages/client/webpack.config');
const env = process.env.NODE_ENV;

const checkRequiredFiles = require('react-dev-utils/checkRequiredFiles');
const formatWebpackMessages = require('react-dev-utils/formatWebpackMessages');
const printHostingInstructions = require('react-dev-utils/printHostingInstructions');
const FileSizeReporter = require('react-dev-utils/FileSizeReporter');
const printBuildError = require('react-dev-utils/printBuildError');

const measureFileSizesBeforeBuild =
  FileSizeReporter.measureFileSizesBeforeBuild;
const printFileSizesAfterBuild = FileSizeReporter.printFileSizesAfterBuild;

const WARN_AFTER_BUNDLE_GZIP_SIZE = 512 * 1024;
const WARN_AFTER_CHUNK_GZIP_SIZE = 1024 * 1024;
// Determine mode (can be dynamic, here we hardcode to 'development')
const isInteractive = process.stdout.isTTY;

if (!checkRequiredFiles([paths.clientSrc, paths.appIndex])) {
  process.exit(1);
}

const argv = process.argv.slice(2);
const writeStatsJson = argv.indexOf('--stats') !== -1;

// webpack enviroment specific
const config = configFactory(env);

// Create the compiler

const { checkBrowsers } = require('react-dev-utils/browsersHelper');
checkBrowsers(paths.appPath, isInteractive)
  .then(() => {
    /**
     * read the current file sizes in build directory.
     * This lets us display how much they changed later.
     */
    return measureFileSizesBeforeBuild(paths.appBuild);
  })
 .then(previousFileSizes => {
    // Remove all content but keep the directory so that
    // if you're in it, you don't end up in Trash
    fs.emptyDirSync(paths.appBuild);
    // Merge with the public folder
    copyPublicFolder();
    // Start the webpack build
    return build(previousFileSizes);
})
.then(
    ({ stats, previousFileSizes, warnings }) => {
  if (warnings.length) {
    console.log(chalk.yellow('Compiled with warnings.\n'));
        console.log(warnings.join('\n\n'));
        console.log(
          '\nSearch for the ' +
            chalk.underline(chalk.yellow('keywords')) +
            ' to learn more about each warning.'
        );
        console.log(
          'To ignore, add ' +
            chalk.cyan('// eslint-disable-next-line') +
            ' to the line before.\n'
        );
  } else {
        console.log(chalk.green('Compiled successfully.\n'));
  }

   console.log('File sizes after gzip:\n');

   printFileSizesAfterBuild(
        stats,
        previousFileSizes,
        paths.appBuild,
        WARN_AFTER_BUNDLE_GZIP_SIZE,
        WARN_AFTER_CHUNK_GZIP_SIZE
      );
  console.log();
      const appPackage = require(paths.appPackageJson);
      const publicUrl = paths.publicUrlOrPath;
      const publicPath = config.output.publicPath;
      const buildFolder = path.relative(process.cwd(), paths.appBuild);
      printHostingInstructions(
        appPackage,
        publicUrl,
        publicPath,
        buildFolder,
      );
    },
     err => {
      const tscCompileOnError = config.stats === 'true';
      console.log('from productions stats:::::::::::',tscCompileOnError);
      if (tscCompileOnError) {
        console.log(
          chalk.yellow(
            'Compiled with the following type errors (you may want to check these before deploying your app):\n'
          )
        );
        printBuildError(err);
      } else {
        console.log(chalk.red('Failed to compile.\n'));
        printBuildError(err);
        process.exit(1);
      }
    }
  )
  .catch(err => {
    if (err && err.message) {
      console.log(err.message);
    }
    process.exit(1);
  });   

  function build(previousFileSizes) {

  console.log('Creating an optimized production build...');

  const compiler = webpack(config);
  return new Promise((resolve, reject) => {
    compiler.run((err, stats) => {
      let messages;
      if (err) {
        if (!err.message) {
          return reject(err);
        }

        let errMessage = err.message;

        // Add additional information for postcss errors
        if (Object.prototype.hasOwnProperty.call(err, 'postcssNode')) {
          errMessage +=
            '\nCompileError: Begins at CSS selector ' +
            err['postcssNode'].selector;
        }

        messages = formatWebpackMessages({
          errors: [errMessage],
          warnings: [],
        });
      } else {
        messages = formatWebpackMessages(
          stats.toJson({ all: false, warnings: true, errors: true })
        );
      }
      if (messages.errors.length) {
        // Only keep the first error. Others are often indicative
        // of the same problem, but confuse the reader with noise.
        if (messages.errors.length > 1) {
          messages.errors.length = 1;
        }
        return reject(new Error(messages.errors.join('\n\n')));
      }
      if (
        process.env.CI &&
        (typeof process.env.CI !== 'string' ||
          process.env.CI.toLowerCase() !== 'false') &&
        messages.warnings.length
      ) {
        console.log(
          chalk.yellow(
            '\nTreating warnings as errors because process.env.CI = true.\n' +
              'Most CI servers set it automatically.\n'
          )
        );
        return reject(new Error(messages.warnings.join('\n\n')));
      }

      const resolveArgs = {
        stats,
        previousFileSizes,
        warnings: messages.warnings,
      };

      // if (writeStatsJson) {
      //   return bfj
      //     .write(paths.appBuild + '/bundle-stats.json', stats.toJson())
      //     .then(() => resolve(resolveArgs))
      //     .catch(error => reject(new Error(error)));
      // }

      return resolve(resolveArgs);
    });

    // Start compiler in watch mode (live prodcution)
    compiler.watch({}, (err, stats) => {
      if (err) {
        console.error('Fatal error during watch:', err);
        return;
      }

      const info = stats.toJson();

      if (stats.hasErrors()) {
        console.error('Compilation errors:');
        console.error(info.errors);
      }

      if (stats.hasWarnings()) {
        console.warn('Compilation warnings:');
        console.warn(info.warnings);
      }

      console.log('Build production --> completed successfully at', new Date().toLocaleTimeString());
   });
});
}

/**
 * this will copy the build files to other location
 */
function copyPublicFolder() {
  fs.copySync(paths.appBuild, paths.appDist, {
    dereference: true,
    filter: file => file !== null,
  });
}
