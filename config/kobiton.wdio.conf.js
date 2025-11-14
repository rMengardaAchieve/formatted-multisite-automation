const configUtils = require('@ffn/automation-core/utils/wdio/config_utils.js')
const customCommands = require('@ffn/automation-core/utils/wdio/custom_commands.js')
const kobitonCredentials = require('@ffn/automation-core/utils/kobiton/kobiton_credentials.js')
const reporting = require('@ffn/automation-core/utils/wdio/reporting.js')
const argv = require('yargs').argv
const date = new Date()
const preserveRuns = [85097, 75073, 92608, 96462, 96463, 97386, 120674, 120675, 121535, 121536]
const iOSConfig = {
    sessionDescription: '',
    deviceOrientation: 'portrait',
    captureScreenshots: true,
    autoWebview: true,
    browserName: 'Safari',
    deviceGroup: 'KOBITON',
    platformName: 'iOS',
    groupId: 12168,
    autoDismissAlerts: true
}
const androidConfig = {
    sessionDescription: '',
    deviceOrientation: 'portrait',
    captureScreenshots: true,
    autoWebview: true,
    browserName: 'Chrome',
    deviceGroup: 'KOBITON',
    platformName: 'android',
    groupId: 12168,
    autoDismissAlerts: true
}

const capabilityList = {
    iOS: {
        ...iOSConfig, ... {
            sessionName: 'ACX Member Dashboard iOS - ' + date.toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles' }),
            deviceName: 'iPhone*',
            platformVersion: '16*',
            autoDismissAlerts: true
        }
    },
    iphoneIos14: {
        ...iOSConfig, ... {
            sessionName: 'ACX Member Dashboard iOS 14 - ' + date.toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles' }),
            deviceName: 'iPhone*',
            platformVersion: '14*',
            autoDismissAlerts: true
        }
    },
    iphoneIos15: {
        ...iOSConfig, ... {
            sessionName: 'ACX Member Dashboard iOS 15 - ' + date.toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles' }),
            deviceName: 'iPhone*',
            platformVersion: '15*',
            autoDismissAlerts: true
        }
    },
    iphoneIos16: {
        ...iOSConfig, ... {
            sessionName: 'ACX Member Dashboard iOS 16 - ' + date.toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles' }),
            deviceName: 'iPhone*',
            platformVersion: '16*',
            autoDismissAlerts: true
        }
    },
    android: {
        ...androidConfig, ... {
            sessionName: 'ACX Member Dashboard Android - ' + date.toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles' }),
            deviceName: '**',
            platformVersion: '**',
            autoDismissAlerts: true
        }
    }
}

function getCurrentBrowser() {
    return argv.platform || 'iOS'
}
function getCapability() {
    return [capabilityList[getCurrentBrowser()]]
}

module.exports = {
    config: {

        capabilities: getCapability(),

        // This is our custom suites configuration, different than the wdio
        // That's why it goes outside of config object
        testRailData: {
            projectId: 23,
            milestoneId: 2973,
            preserveRuns: preserveRuns,
            testRunName: 'Achieve.com - Tests'
        },

        suites: {
            publicMobileRegression: [
                '../test/specs/dotcom/prod_sanity/mp_sanity_redirect_validation_test.js',
                '../test/specs/dotcom/prod_sanity/pages_sanity_test.js',
                '../test/specs/dotcom/navigation/footer_validation_test.js',
                '../test/specs/dotcom/navigation/header_validation_test.js',
                '../test/specs/dotcom/seo/robots_text_test.js',
            ],
            authMobileRegression: [
                '../test/specs/acx_auth/happypath/happy_path_reset_password_test.js',
                '../test/specs/acx_auth/content/signin_page/not_a_member_banner_test.js',
            ],
            dashboardMobileRegression: [
                '../test/specs/member_dashboard/in_flight/apl/happy_path_apl_passwordless_test.js',
                '../test/specs/member_dashboard/in_flight/ahl/happy_path_ahl_passwordless_test.js',
                '../test/specs/member_dashboard/member/apl/happy_path_apl_member_test.js',
                '../test/specs/member_dashboard/components/navigation/logout_test.js',
                '../test/specs/member_dashboard/components/change_password/change_password_modal_test.js',
                '../test/specs/member_dashboard/member/ar/happy_path_ar_member_with_settlement_test.js'
            ],
        },
        specs: [
            '../test/specs/**/*.js',
        ],
        exclude: [
        ],
        reporters: reporting.getReports(),
        maxInstances: 3,

        protocol: 'https',
        hostname: 'api.kobiton.com',
        user: kobitonCredentials.credentials.username,
        key: kobitonCredentials.credentials.password,
        port: 443,
        logLevel: 'warn',

        mochaOpts: {
            ui: 'bdd',
            timeout: 1640000
        },

        waitforTimeout: 30000,

        // eslint-disable-next-line no-unused-vars
        before: async function (capabilities, specs) {
            await customCommands.addCommands({})
        },

        afterTest: async function (test, context, { error, result, duration, passed, retries }) {
            await configUtils.afterTest(test, context, { error, result, duration, passed, retries, isKobitonTest: true })
        }
    }
}