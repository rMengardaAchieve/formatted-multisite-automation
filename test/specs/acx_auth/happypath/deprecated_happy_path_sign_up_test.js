/**
 * @author drodriguezFDR
 * @date 02-02-2023
*/

const SignIn = require('../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const mailosaurService = require('@ffn/automation-core/utils/mailosaur/email_handler.js')
const { globalPass1, inFlightUsers: { ahl } } = require('../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign Up', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3886171
        this.currentTest.testId = 3886171
        this.tags = ['Achieve', 'signUp', 'mobile_regression', 'pending_acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('New achieve user using Sign up', async () => {
        let newUser = mailosaurService.generateTeamEmail('acx_automation')

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(ahl.userEmail)

        const signUpPage = await passwordPage.goToSignUp()
        const offersPage = await signUpPage.doAchieveSignUpAndContinue(newUser, globalPass1)

        await offersPage.isDisplayed()
        await offersPage.verifyWelcomeBanner()
    })
})