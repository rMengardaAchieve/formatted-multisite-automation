const baseConfig = require('./../node_modules/@ffn/automation-core/config/wdio.conf.js').config
const merge = require('deepmerge')

exports.config = merge(baseConfig, {

    maxInstances: 1,
    connectionRetryTimeout: 40000,

    suites: {
        dotcom: [
            '../test/specs/dotcom/**/*.js'
        ],
        regression: [
            '../test/specs/dotcom/about_us/*.js',
            '../test/specs/dotcom/design/*.js',
            '../test/specs/dotcom/error/*.js',
            '../test/specs/dotcom/homepage/*.js',
            '../test/specs/dotcom/navigation/*.js',
            '../test/specs/dotcom/policies/*.js',
            '../test/specs/dotcom/press/*.js',
            '../test/specs/dotcom/prod_sanity/*.js',
            '../test/specs/dotcom/products/*.js'
        ],
        content: ['../test/specs/dotcom/**/*content*.js'],
        design: ['../test/specs/dotcom/design/*.js'],
        ada: ['../test/specs/dotcom/accessibility/*_test.js'],
        homepage: ['../test/specs/dotcom/homepage/*.js'],
        navigation: ['../test/specs/dotcom/navigation/*.js'],
        press: ['../test/specs/dotcom/press/**/*.js'],
        products: ['../test/specs/dotcom/products/*.js'],
        acx_public_sanity: [
            '../test/specs/dotcom/prod_sanity/mp_sanity_redirect_validation_test.js',
            '../test/specs/dotcom/prod_sanity/pages_sanity_test.js',
            '../test/specs/dotcom/navigation/footer_validation_test.js',
            '../test/specs/dotcom/navigation/header_validation_test.js',
            '../test/specs/dotcom/seo/robots_text_test.js',
        ],
        acx_public_post_release: [
            '../test/specs/dotcom/navigation/*.js',
            '../test/specs/dotcom/prod_sanity/*.js',
            '../test/specs/dotcom/homepage/hp_content_test.js',
            '../test/specs/dotcom/products/debt_resolve_content_test.js',
            '../test/specs/dotcom/products/home_equity_loan_cta_test.js',
            '../test/specs/dotcom/about_us/personal_loans_hero_test.js',
            '../test/specs/dotcom/about_us/about_us_content_test.js',
            '../test/specs/dotcom/policies/policies_navigation_test.js',
            '../test/specs/dotcom/seo/robots_text_test.js',
        ],
        acx_auth: [
            '../test/specs/acx_auth/*.js',
            '../test/specs/acx_auth/*/**.js',
        ],
        acx_auth_sanity: [
            '../test/specs/acx_auth/happypath/happy_path_reset_password_test.js'
        ],
        acx_dashboard: [
            '../test/specs/acx_dashboard/*.js',
            '../test/specs/acx_dashboard/*/**.js',
            '../test/specs/acx_dashboard/*/**/**.js',
        ],
        acx_dashboard_sanity: [
            '../test/specs/acx_dashboard/member_dashboard/in_flight/apl/happy_path_apl_passwordless_test.js',
            '../test/specs/acx_dashboard/member_dashboard/in_flight/ahl/happy_path_ahl_passwordless_test.js',
            //'../test/specs/acx_dashboard/member_dashboard/in_flight/ahl/happy_path_ahl_password_test.js', //DEPRECATED.
            '../test/specs/acx_dashboard/member_dashboard/member/apl/happy_path_apl_member_test.js',
            '../test/specs/acx_dashboard/member_dashboard/member/ahl/happy_path_ahl_member_test.js',
            //'../test/specs/acx_dashboard/member_dashboard/components/navigation/footer_test.js',
            '../test/specs/acx_dashboard/member_dashboard/components/change_password/change_password_test.js',
            '../test/specs/acx_dashboard/member_dashboard/components/navigation/logout_test.js',
            //'../test/specs/acx_dashboard/member_dashboard/member/ar/happy_path_ar_member_with_settlement_test.js',
            '../test/specs/acx_dashboard/member_dashboard/member/ar/happy_path_ar_member_without_settlement_test.js'
        ],
        dotcomVisual: [
            '../test/specs/dotcom/visual/**_visual_test.js'
        ],
        dashboardMobileRegression: [
            '../test/specs/acx_dashboard/member_dashboard/in_flight/apl/happy_path_apl_passwordless_test.js',
            '../test/specs/acx_dashboard/member_dashboard/in_flight/ahl/happy_path_ahl_passwordless_test.js',
            '../test/specs/acx_dashboard/member_dashboard/member/apl/happy_path_apl_member_test.js',
            '../test/specs/acx_dashboard/member_dashboard/components/navigation/logout_test.js',
            '../test/specs/acx_dashboard/member_dashboard/components/change_password/change_password_modal_test.js',
            //'./test/specs/acx_dashboard/member_dashboard/member/ar/happy_path_ar_member_with_settlement_test.js'
        ],
    },
    specs: [
        '../test/specs/**/*.js'
    ],
    exclude: [
        '../test/specs/acx_auth/accessibility/*.js',
        '../test/specs/dotcom/accessibility/*.js',
        '../test/specs/dotcom/visual/*.js',
        '../test/specs/**/deprecated_*.js'
    ]
})