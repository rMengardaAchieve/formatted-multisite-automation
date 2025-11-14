const preserveRuns = [85097, 75073, 92608, 96462, 96463, 97386, 120674, 120675, 121535, 121536, 326290]
const defaultReleaseData = {
    dotcom: {
        projectId: 23,
        milestoneId: 4767
    },
    authWeb: {
        projectId: 23,
        milestoneId: 4765
    },
    dashboard: {
        projectId: 23,
        milestoneId: 4764
    }
}

module.exports = {
    testRailData: {
        projectId: 23,
        milestoneId: 2973,
        testRunName: 'Achieve.com - Tests'
    },
    cloudFunction: {
        region: 'us-central1',
        functionName: 'acx-testexecutor',
        projectName: 'ffnproject-66d7e7d94034',
        zipFile: 'acx_function_gen2.zip',
        allureCategories: 'categories.json'
    },
    suites: {
        dotcom: {
            testRailData: {
                projectId: 23,
                milestoneId: 3147,
                testRunName: 'Achieve dotcom - Nightly Regression - '
            },
            group: './test/specs/dotcom/',
            excludeFolders: [
                'accessibility/',
                'visual/',
                'prod_sanity/',
                'mobile/'
            ],
            excludeFiles: ['deprecated_']
        },
        publicSanityProd: {
            testRailData: {
                projectId: 23,
                milestoneId: 3170,
                preserveRuns: preserveRuns,
                testRunName: 'Achieve Public - Sanity prod tests'
            },
            specs: [
                './test/specs/dotcom/prod_sanity/mp_sanity_redirect_validation_test.js',
                './test/specs/dotcom/prod_sanity/pages_sanity_test.js',
                './test/specs/dotcom/navigation/footer_validation_test.js',
                './test/specs/dotcom/navigation/header_validation_test.js',
                './test/specs/dotcom/seo/robots_text_test.js',
            ]
        },
        publicADA: {
            testRailData: {
                projectId: 23,
                milestoneId: 4046,
                preserveRuns: preserveRuns,
                testRunName: 'Achieve ADA Tests'
            },
            group: './test/specs/dotcom/accessibility/',
            excludeFiles: ['deprecated_']
        },
        authSanityProd: {
            testRailData: {
                projectId: 23,
                milestoneId: 3339,
                preserveRuns: preserveRuns,
                testRunName: 'Achieve Auth - Sanity prod tests'
            },
            specs: [
                './test/specs/acx_dashboard/member_dashboard/components/change_password/change_password_test.js'
            ]
        },
        achieveDashboardSanityProd: {
            testRailData: {
                projectId: 23,
                milestoneId: 3405,
                preserveRuns: preserveRuns,
                testRunName: 'Achieve ACX Dashboard - Sanity prod tests'
            },
            specs: [
                './test/specs/acx_dashboard/member_dashboard/in_flight/apl/happy_path_apl_passwordless_test.js',
                './test/specs/acx_dashboard/member_dashboard/in_flight/ahl/happy_path_ahl_passwordless_test.js',
                './test/specs/acx_dashboard/member_dashboard/member/apl/happy_path_apl_member_test.js',
                './test/specs/acx_dashboard/member_dashboard/member/ahl/happy_path_ahl_member_test.js',
                //'./test/specs/acx_dashboard/member_dashboard/components/navigation/footer_test.js',
                './test/specs/acx_dashboard/member_dashboard/components/navigation/logout_test.js',
                './test/specs/acx_dashboard/member_dashboard/member/ar/happy_path_ar_member_without_settlement_test.js',
                //'./test/specs/acx_dashboard/mxp/dashboard/account_detail/mxp_account_details_credit_card_test.js',
                //'./test/specs/acx_dashboard/mxp/dashboard/account_detail/mxp_account_details_personal_loans_tradeline_test.js',
                //'./test/specs/acx_dashboard/mxp/dashboard/how_are_these_numbers_calculated/mxp_how_are_these_numbers_calculated_content_test.js',
                //'./test/specs/acx_dashboard/mxp/dashboard/overview/debt_overview/mxp_debt_overview_validation_test.js',
                //'./test/specs/acx_dashboard/mxp/dashboard/overview/graphs/mxp_future_payments_cfos_graphs_without_ar_offer_test.js',
                //'./test/specs/acx_dashboard/mxp/dashboard/overview/graphs/mxp_monthly_payments_cfos_graphs_without_ar_offer_test.js'
            ]
        },
        fdrMXPDashboardSanityProd: {
            testRailData: {
                projectId: 23,
                milestoneId: 3405,
                preserveRuns: preserveRuns,
                testRunName: 'FDR MXP Dashboard - Sanity prod tests'
            },
            specs: [
                './test/specs/acx_dashboard/mxp/dashboard/account_detail/mxp_account_details_credit_card_test.js',
                './test/specs/acx_dashboard/mxp/dashboard/account_detail/mxp_account_details_personal_loans_tradeline_test.js',
                './test/specs/acx_dashboard/mxp/dashboard/how_are_these_numbers_calculated/mxp_how_are_these_numbers_calculated_content_test.js',
                './test/specs/acx_dashboard/mxp/dashboard/overview/debt_overview/mxp_debt_overview_validation_test.js',
                './test/specs/acx_dashboard/mxp/dashboard/overview/graphs/mxp_future_payments_cfos_graphs_without_ar_offer_test.js',
                './test/specs/acx_dashboard/mxp/dashboard/overview/graphs/mxp_monthly_payments_cfos_graphs_without_ar_offer_test.js'
            ]
        },
        achieveAuthWebRegression: {
            testRailData: {
                projectId: 23,
                milestoneId: 3540
            },
            group: './test/specs/acx_auth/',
            excludeFolders: [
                'accessibility', 'visual'
            ],
            excludeFiles: ['signup_content_validation_test.js', 'happy_path_sign_up_test.js', 'happy_path_sign_up_growth_redirect_test.js', 'deprecated_', 'fdr_']
        },
        memberDashboardRegression: {
            testRailData: {
                projectId: 23,
                milestoneId: 3406
            },
            group: './test/specs/acx_dashboard/member_dashboard',
            excludeFolders: [
                'accessibility', 'performance'
            ],
            excludeFiles: ['deprecated_', 'fdr_', 'sinch_issue_']
        },
        achieveMxpDashboardRegression: {
            testRailData: {
                projectId: 23,
                milestoneId: 3406
            },
            group: './test/specs/acx_dashboard/mxp',
            excludeFolders: [
                'accessibility', 'performance'
            ],
            excludeFiles: ['deprecated_', 'fdr_', 'sinch_issue_']
        },
        fdrDashboardRegression: {
            testRailData: {
                projectId: 23,
                milestoneId: 4699
            },
            group: './test/specs/acx_dashboard/mxp',
            excludeFolders: [
                'accessibility', 'performance'
            ],
            excludeFiles: ['deprecated_', 'achieve_', 'sinch_issue_']
        },
        acxPostReleaseRegression: {
            testRailData: {
                projectId: 23,
                milestoneId: 3706,
                preserveRuns: preserveRuns,
                testRunName: 'Achieve Public - Post Release Tests'
            },
            specs: [
                './test/specs/dotcom/navigation/*.js',
                './test/specs/dotcom/prod_sanity/*.js',
                './test/specs/dotcom/homepage/hp_content_test.js',
                './test/specs/dotcom/products/debt_resolve_content_test.js',
                './test/specs/dotcom/products/home_equity_loan_cta_test.js',
                './test/specs/dotcom/about_us/personal_loans_hero_test.js',
                './test/specs/dotcom/about_us/about_us_content_test.js',
                './test/specs/dotcom/policies/policies_navigation_test.js',
                './test/specs/dotcom/seo/robots_text_test.js',
            ]
        },
        releaseDotcom: {
            testRailData: { ...defaultReleaseData.dotcom, ...{ testRunName: 'Release Achieve dotcom - Regression - ' } },
            group: './test/specs/dotcom/',
            excludeFolders: ['accessibility/', 'visual/', 'prod_sanity/', 'mobile/'],
            excludeFiles: ['deprecated_']
        },
        releaseAchieveAuthWeb: {
            testRailData: { ...defaultReleaseData.authWeb, ...{ testRunName: 'Release Auth-Web - Achieve Brand - Regression - ' } },
            group: './test/specs/acx_auth/',
            excludeFolders: ['accessibility', 'visual'],
            excludeFiles: ['signup_content_validation_test.js', 'happy_path_sign_up_test.js', 'happy_path_sign_up_growth_redirect_test.js', 'deprecated_', 'fdr_']
        },
        releaseAcxDashboard: {
            testRailData: { ...defaultReleaseData.dashboard, ...{ testRunName: 'Release ACX_Dashboard - Regression - ' } },
            group: './test/specs/acx_dashboard/',
            excludeFolders: ['accessibility', 'performance'],
            excludeFiles: ['deprecated_', 'fdr_']
        },
        releaseMemberDashboard: {
            testRailData: { ...defaultReleaseData.dashboard, ...{ testRunName: 'Release ACX_Dashboard (Member Dashboard) - Regression - ' } },
            group: './test/specs/acx_dashboard/member_dashboard',
            excludeFolders: ['accessibility', 'performance'],
            excludeFiles: ['deprecated_', 'fdr_']
        },
        releaseFDRDashboard: {
            testRailData: { ...defaultReleaseData.dashboard, ...{ testRunName: 'Release ACX_Dashboard - FDR Brand - Regression - ' } },
            group: './test/specs/acx_dashboard/mxp',
            excludeFolders: ['accessibility', 'performance'],
            excludeFiles: ['deprecated_', 'achieve_']
        }
    }
}