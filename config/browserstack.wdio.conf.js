const argv = require('yargs').argv
const bsCapabilities = require('./capabilities/browserstack_capabilities.js')
const reporting = require('@ffn/automation-core/utils/wdio/reporting.js')
const customCommands = require('@ffn/automation-core/utils/wdio/custom_commands.js')
const configUtils = require('@ffn/automation-core/utils/wdio/config_utils.js')

function getCurrentBrowser() {
    return argv.platform || 'iOS'
}
function getCapability() {
    return [(bsCapabilities.supportedCapabilities())[getCurrentBrowser()]]
}

exports.config = {

    testRailData: {
        projectId: 23,
        milestoneId: 2973,
        testRunName: 'Achieve Execution'
    },

    runner: 'local',
    waitforTimeout: 30000,
    // connectionRetryTimeout: 40000,
    maxInstances: 2, // 2 parallel and 5 in the queue
    services: [['browserstack', {
        browserstackLocal: true,
    }]],

    user: 'testengineering1',
    key: 'oe53HfvHcxqQqvF5wreD',

    path: '/wd/hub',

    specFileRetries: 1,

    logLevel: 'warn',
    capabilities: getCapability(),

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
            '../test/specs/acx_auth/content/signin_page/not_a_member_banner_test.js'
        ],
        dashboardMobileRegression: [
            '../test/specs/acx_dashboard/member_dashboard/in_flight/apl/happy_path_apl_passwordless_test.js',
            '../test/specs/acx_dashboard/member_dashboard/in_flight/ahl/happy_path_ahl_passwordless_test.js',
            '../test/specs/acx_dashboard/member_dashboard/member/apl/happy_path_apl_member_test.js',
            '../test/specs/acx_dashboard/member_dashboard/components/navigation/logout_test.js',
            '../test/specs/acx_dashboard/member_dashboard/components/change_password/change_password_modal_test.js',
            //'./test/specs/acx_dashboard/member_dashboard/member/ar/happy_path_ar_member_with_settlement_test.js'
        ],
        acx_auth_sanity: [
            '../test/specs/acx_auth/happypath/happy_path_reset_password_test.js'
        ],
        acx_dashboard_sanity: [
            '../test/specs/acx_dashboard/member_dashboard/in_flight/ahl/happy_path_ahl_password.js',
            '../test/specs/acx_dashboard/member_dashboard/in_flight/ahl/happy_path_ahl_passwordless.js',
            '../test/specs/acx_dashboard/member_dashboard/in_flight/apl/happy_path_apl_passwordless.js',
            '../test/specs/acx_dashboard/member_dashboard/member/apl/happy_path_apl_member.js',
        ]
    },

    specs: [
        '../test/specs/**/*.js',
        '../test/specs/*.js'
    ],

    framework: 'mocha',
    reporters: reporting.getReports(),
    mochaOpts: {
        ui: 'bdd',
        timeout: 1640000
    },

    // eslint-disable-next-line no-unused-vars
    before: function (capabilities, specs) {
        customCommands.addCommands({ pa11y: false })
    },

    afterTest: function (test, context, { error, result, duration, passed, retries }) {
        return configUtils.afterTest(test, context, { error, result, duration, passed, retries })
    }
}