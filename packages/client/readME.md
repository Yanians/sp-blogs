# HOW TO

 - be sure package.json is present on the root folder
 - open the terminal and run npm install
 - after installing the package:
 - run npm install -w packages/client && npm install -w packages/server
 
## CLIENT DEVE3LOPMENT

 ### open terminal on the root folder
1. the build typescript should run `npm run transpiled-project-folder`
 - ***copy both server and client *** to root folder this was transpiled to js files

2. the development webpack should run `npm run build-development`
 - ***this will create a build folder inside public root***

3. the server should run `npm start:client`

4. ***open on the browser to*** [http://localhost:5000](http://localhost:5000)


## CLIENT PRODUCTION

### open terminal on the root folder

1. the build typescript should run `npm run build-server`
 - ***copy both server and client *** to root folder this was transpiled to js files

2. the production webpack should run `npm run build-production`

3. ***open on the browser to*** [http://localhost:5000](http://localhost:5000)


 