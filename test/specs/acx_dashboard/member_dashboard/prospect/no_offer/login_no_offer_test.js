/**
 * @author drodriguezFDR
 * @date 08-04-2023
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { inFlightUsers: { noOffers } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign In - Prospect user without offer', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5351518
        this.currentTest.testId = 5351518
        this.tags = ['Achieve', 'signIn', 'prospect', 'no_offer', 'acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('User login without offers', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordlessPage = await signInPage.doSignInPasswordless(noOffers.passwordlessUser)
        const growthExperimentalPage = await passwordlessPage.fillCodeAndContinueToPxpExperimental(await passwordlessPage.getOtpCodeFromEmail())
        await growthExperimentalPage.isPageDisplayed()

    })
})