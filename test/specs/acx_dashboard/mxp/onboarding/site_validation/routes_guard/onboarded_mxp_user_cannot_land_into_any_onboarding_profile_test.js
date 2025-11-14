/**
 * @author drodriguezFDR
 * @date 09-04-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const MXPCreateProfilePage = require('../../../../../../../pages/acx_dashboard/mxp/onboarding/create_profile/mxp_create_profile_page.js')
const MXPVerifyProfile = require('../../../../../../../pages/acx_dashboard/mxp/onboarding/verify_profile/mxp_verify_profile_page.js')
const MXPConfirmProfilePage = require('../../../../../../../pages/acx_dashboard/mxp/onboarding/confirm_profile/mxp_confirm_profile_page.js')
const MXPAdditionalInfoPage = require('../../../../../../../pages/acx_dashboard/mxp/onboarding/kba/mxp_additional_info_page.js')
const MXPKbaVerifyPage = require('../../../../../../../pages/acx_dashboard/mxp/onboarding/kba/mxp_kba_verify_page.js')
const { globalPass1, users: { userWithAllOffers } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP Onboarding - Login', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/12173523
        this.currentTest.testId = 12173523
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Onboarding - MXP onboarded user cannot access to any MXP onboarding page', async () => {

        const pages = [
            new MXPCreateProfilePage(),
            new MXPVerifyProfile(),
            new MXPConfirmProfilePage(),
            new MXPAdditionalInfoPage(),
            new MXPKbaVerifyPage()
        ]

        //Verifying login
        const signInPage = new SignIn()
        await signInPage.navigate()

        const passwordPage = await signInPage.doSignInWithPassword(userWithAllOffers.email)
        const mxpOverviewPage = await passwordPage.doSignInAndGoToMXPDashboard(globalPass1)
        await mxpOverviewPage.isDisplayed()
        await mxpOverviewPage.highInterestSection.isDisplayed()

        for (const page of pages) {
            await page.navigate()
            await browser.pause(800) //Route guard is working before urlRedorection so adding this pause to be sure navigate was triggered
            await browser.waitForPageToLoad()
            await mxpOverviewPage.isDisplayed()
        }

    })
})