const argv = require('yargs').argv
const browserstackCapabilitiesList = require('./visual_browserstack_capabilities.js')
const browserStackCapability = browserstackCapabilitiesList.supportedCapabilities()

module.exports = {

    DEFAULT_BROWSER: 'puppeteer',
    DEFAULT_BROWSER_BS: 'chrome',

    getCurrentBrowser() {
        return argv.browser || this.DEFAULT_BROWSER
    },

    getCurrentBrowserBS() {
        return argv.browser || this.DEFAULT_BROWSER_BS
    },

    getBrowserstackCapabilities() {
        if (argv.parallel && argv.parallel === 'true') {
            return [browserStackCapability]
        } else {
            return [browserStackCapability[argv.browser]]
        }
    },

    getPath() {
        return '/'
    }
}
