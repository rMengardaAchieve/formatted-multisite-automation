## ACX\_Automation Project

### Getting started

1.  Install [NodeJS (v.16)](https://nodejs.org/en/blog/release/v16.16.0) or to handle multiple NodeJS versions we can use [NVM](https://github.com/nvm-sh/nvm/blob/master/README.md)
2.  On root project folder run `npm i` (**Note**: On bitbucket we are not installing all dependencies so our pipelines should contain `npm install --no-optional`)
3.  Create on root project folder the `.npmrc` file. Inside of this local file, we need to add the following content:  
    `//registry.npmjs.org/:_authToken="${authKey to ask to QA Team}"`


### Running tests for Desktop (wdio)

#### Local execution using spec, suite or tags

node ./execute.js config/wdio.conf.js --tag=signIn --env staging

node ./execute.js config/wdio.conf.js --suite=acx\_dashboard\_sanity --env staging

node ./execute.js config/wdio.conf.js --spec ./test/specs/member\_dashboard/components/navigation/logout\_test.js --env staging


### Running tests for Mobile using Appium

#### Local execution using spec, suite or tags

node ./execute.js config/appium.wdio.conf.js --suite=dashboardMobileRegression --platform android

node ./execute.js config/appium.wdio.conf.js --suite=authMobileRegression --platform iOS


### Running tests for Mobile using Kobiton

##### Running a single spec

node ./execute.js config/kobiton.wdio.conf.js --spec ./test/specs/member\_dashboard/components/navigation/logout\_test.js --platform android

node ./execute.js config/kobiton.wdio.conf.js --spec ./test/specs/member\_dashboard/components/navigation/logout\_test.js --platform iOS

##### Running a test suite spec

node ./execute.js config/kobiton.wdio.conf.js --suite=authMobileRegression --platform android

node ./execute.js config/kobiton.wdio.conf.js --suite=authMobileRegression --platform iOS


### Running tests for Mobile using Browserstack

##### Running a single spec

node ./execute.js config/browserstack.wdio.conf.js --spec ./test/specs/member\_dashboard/components/navigation/logout\_test.js --platform android

node ./execute.js config/browserstack.wdio.conf.js --spec ./test/specs/member\_dashboard/components/navigation/logout\_test.js --platform iOS

##### Running a test suite spec

node ./execute.js config/browserstack.wdio.conf.js --suite=authMobileRegression --platform android

node ./execute.js config/browserstack.wdio.conf.js --suite=authMobileRegression --platform iOS


### Parameters for test execution

*   **browser** {chrome(default), safari, firefox, headless\_chrome}
*   **platform** {android, iOS}. For browserstack we can see the capabilities file: `./config/capabilities/browserstack_capabilities.js` 
*   **env** {dev, staging, prod}**.** For dotcom (public site) we are able to run on ephemeral (allowed envs: `./data/dotcom/url_data.js`)