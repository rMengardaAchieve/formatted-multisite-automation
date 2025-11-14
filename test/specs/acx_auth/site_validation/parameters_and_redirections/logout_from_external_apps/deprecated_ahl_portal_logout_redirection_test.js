/**
 * @author drodriguezFDR
 * @date 12-27-2023
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { inFlightUsers: { ahl } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Logout - AHL portal', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8328088
        this.currentTest.testId = 8328088
        this.tags = ['Achieve', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('AHL Portal logout - Verifying logout destination', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login     
        const passwordlessPage = await signInPage.doSignInPasswordless(ahl.passwordlessEmail)
        const offersPage = await passwordlessPage.fillCodeAndContinueToPxpReviewVerification(await passwordlessPage.getOtpCodeFromEmail())
        await offersPage.isDisplayed()

        //Cards visibility
        const achieveLoanPage = await offersPage.verifyHelInflightCard()
        await achieveLoanPage.verifyUserHasLoggedIn()

        const achievePublicSite = await achieveLoanPage.doLogout()
        await achievePublicSite.isDisplayed()
    })
})