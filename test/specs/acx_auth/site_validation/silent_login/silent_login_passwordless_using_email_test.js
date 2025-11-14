/**
 * @author drodriguezFDR
 * @date 05-30-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const DashboardOffersPage = require('../../../../../pages/acx_dashboard/member_dashboard/offers/offers_page.js')
const { inFlightUsers: { apl } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('Passwordless Silent login - Sign in using email and url', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5067980
        this.currentTest.testId = 5067980
        this.tags = ['Achieve', 'signIn', 'auth_validation', 'silent_login', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Silent Login - Passwordless user is able to auto-login using his email', async () => {

        const signInPage = new SignIn()
        const offersPage = new DashboardOffersPage()
        const passwordlessPage = await signInPage.doOtpSilentLogin(offersPage.getDashboardUrl(), apl.passwordlessEmailForSilent.email, apl.passwordlessEmailForSilent.ct)

        //Passwordless
        const pxpInformationPage = await passwordlessPage.fillCodeAndContinueToPxpReviewInformation(await passwordlessPage.getOtpCodeFromEmail())
        await pxpInformationPage.isDisplayed()

    })
})