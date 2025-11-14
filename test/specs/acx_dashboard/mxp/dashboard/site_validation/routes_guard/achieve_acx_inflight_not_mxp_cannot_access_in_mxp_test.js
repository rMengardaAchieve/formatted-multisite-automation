/**
 * @author drodriguezFDR
 * @date 04-05-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const MXPOverviewPage = require('../../../../../../../pages/acx_dashboard/mxp/dashboard/pages/overview_page/mxp_overview_page.js')
const { inFlightUsers: { apl } } = require('../../../../../../../data/acx_auth/login_data.js').getUsers()

describe('MXP Onboarding - Login', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9853681
        this.currentTest.testId = 9853681
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Route guard - Inflight user that is not MXP cannot access in MXP Dashboard', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordlessPage = await signInPage.doSignInPasswordless(apl.passwordlessEmail)
        const pxpReviewInformationPage = await passwordlessPage.fillCodeAndContinueToPxpReviewInformation(await passwordlessPage.getOtpCodeFromEmail())
        await pxpReviewInformationPage.isDisplayed()

        const mxpOverviewPage = new MXPOverviewPage(apl.passwordlessEmail)
        await mxpOverviewPage.navigate()
        await browser.pause(1500) //User is getting a flash screen so fast, so setting this wait to not get a false-positive on the next method
        await pxpReviewInformationPage.isDisplayed()
    })
})