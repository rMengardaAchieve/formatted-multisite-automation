const reporting = require('@ffn/automation-core/utils/wdio/reporting.js')
const capabilities = require('./visual_capabilities.js')
const customApplitoolsService = require('@ffn/automation-core/utils/wdio/applitools_service.js').default

exports.config = {

    waitforTimeout: 30000,
    maxInstances: 1,

    services: [['browserstack', {
        browserstackLocal: true
    }], [customApplitoolsService]],
    user: 'testengineering1',
    key: 'oe53HfvHcxqQqvF5wreD',
    specFileRetries: 0,

    logLevel: 'warn',
    capabilities: capabilities.getBrowserstackCapabilities(),

    suites: {
        dotcomVisual: [
            '../test/specs/dotcom/visual/achieve_about_visual_test.js',
            '../test/specs/dotcom/visual/achieve_be_savvy_visual_test.js',
            '../test/specs/dotcom/visual/achieve_find_loans_visual_test.js',
            '../test/specs/dotcom/visual/achieve_homepage_visual_test.js',
            '../test/specs/dotcom/visual/achieve_manage_debt_visual_test.js',
        ],
        authWebVisual: [
            './test/specs/acx_auth/visual/auth0_universal_login_visual_test.js',
            './test/specs/acx_auth/visual/auth0_reset_password_visual_test.js'
        ]
    },
    specs: [
        './test/specs/dotcom/**/*.js',
        './test/specs/acx_auth/**/*.js',
    ],
    framework: 'mocha',
    reporters: reporting.getReports(),
    mochaOpts: {
        ui: 'bdd',
        timeout: 1640000
    }
}