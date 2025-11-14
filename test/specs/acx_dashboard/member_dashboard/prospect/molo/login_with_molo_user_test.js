/**
 * @author drodriguezFDR
 * @date 02-14-2024
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { inFlightUsers: { noOffers } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign In - Prospect user without offer', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9117701
        this.currentTest.testId = 9117701
        this.tags = ['Achieve', 'signIn', 'prospect', 'no_offer', 'acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MoLO - User login without offers', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(noOffers.moloUser1.email)
        const pxpLandingPage = await passwordPage.doSignInAndGoToPXPEligibility(noOffers.moloUser1.pass)
        await pxpLandingPage.verifyEligibilityForm()

    })
})