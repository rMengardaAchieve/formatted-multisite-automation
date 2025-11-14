/**
 * @author drodriguezFDR
 * @date 11-14-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const mailosaurService = require('@ffn/automation-core/utils/mailosaur/email_handler.js')
const authenticationApi = require('../../../../../utils/apis/hub/authentication_api.js')

describe('ADA Validation - Member Dashboard', function () {
    this.retries(0)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6430441
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-1382'
        this.currentTest.testId = 6430441
        this.tags = ['Achieve', 'dashboard_ada']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Offers page - No offers - Accesibility test', async () => {
        let userData = { email: mailosaurService.generateTeamEmail('acx_automation'), firstName: 'Mark', lastName: 'Mayerberger' }

        logger.log('User email: ' + userData.email)
        await authenticationApi.createAuthenticationUserWithOTP(userData)

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Login with password account
        const passwordlessPage = await signInPage.doSignInPasswordless(userData.email)
        const offersPage = await passwordlessPage.fillCodeAndContinueToPxpReviewVerification(await passwordlessPage.getOtpCodeFromEmail())
        await offersPage.isDisplayed()

        await offersPage.runAccessibilityTest('acx_dashboard_prospect_no_offer')
    })
})