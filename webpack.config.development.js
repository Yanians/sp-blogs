require('source-map-support/register');
const fs = require('fs');
const webpack = require('webpack');
const paths = require('./packages/client/configEnv');
const checkRequiredFiles = require('react-dev-utils/checkRequiredFiles');
const configFactory = require('./packages/client/webpack.config');
const { 
  createCompiler,
  choosePort,
   prepareUrls,
   } = require('react-dev-utils/WebpackDevServerUtils');

// Determine mode (can be dynamic, here we hardcode to 'development')
const env = process.env.NODE_ENV;
const DEFAULT_PORT = parseInt(process.env.PORT, 10) || 5000;
const HOST = process.env.HOST || '0.0.0.0';
const isInteractive = process.stdout.isTTY;

if (!checkRequiredFiles([paths.trialHhtml, paths.trialIndex])) {
  process.exit(1);
}
// Create the compiler
// const compiler = webpack(config);

// Start compiler in watch mode (live development)

const { checkBrowsers } = require('react-dev-utils/browsersHelper');
checkBrowsers(paths.appPath, isInteractive)
  .then(() => {
    // We attempt to use the default port but if it is busy, we offer the user to
    // run on a different port. `choosePort()` Promise resolves to the next free port.
    return choosePort(HOST, DEFAULT_PORT);
  })
  .then(port => {
    if (port == null) {
      // We have not found a port.
      return;
    }

const config = configFactory(env);
console.log('ENTRY:::::::::',config.entry);
console.log('TARGET:::::::::',config.target);
const appName = require(paths.appPackageJson).name;
const protocol = process.env.HTTPS === 'true' ? 'https' : 'http';
const useTypeScript = fs.existsSync(paths.appTsConfig);
const urls = prepareUrls(
  protocol,
  HOST,
  port,
paths.publicUrlOrPath.slice(0, -1)
)

const compiler = createCompiler({
  appName,
  config,
  urls,
  useTypeScript,
  webpack
});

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

  console.log(`Build ${env} completed successfully at`, new Date().toLocaleTimeString());
})

})
  .catch(err => {
    if (err && err.message) {
      console.log(err.message);
    }
    process.exit(1);
  });