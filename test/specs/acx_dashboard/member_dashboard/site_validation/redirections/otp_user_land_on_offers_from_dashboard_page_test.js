/**
 * @author drodriguezFDR
 * @date 12-06-2023
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const dataUtils = require('../../../../../../data/acx_auth/data_utils.js')
const DashboardHomePage = require('../../../../../../pages/acx_dashboard/homepage/dashboard_home_page.js')

describe('Dashboard page Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6640338
        this.currentTest.testId = 6640338
        this.tags = ['acx_dashboard', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Passwordless user went to dashboard homepage and is redirected to offers page', async () => {
        //Data creation
        let userData = await dataUtils.generateNewUserWithOtp()

        //Going to Sign in page
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordlessPage = await signInPage.doSignInPasswordless(userData.email)
        const pxpEligibilityPage = await passwordlessPage.fillCodeAndContinueToPxpEligiblity(await passwordlessPage.getOtpCodeFromEmail())
        await pxpEligibilityPage.verifyEligibilityForm()

        //Verify redirection from Dashboard homepage
        const dashboardPage = new DashboardHomePage(userData.email)
        await dashboardPage.navigate()
        await pxpEligibilityPage.verifyEligibilityForm()

    })
})