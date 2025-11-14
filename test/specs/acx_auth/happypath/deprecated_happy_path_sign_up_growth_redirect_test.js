/**
 * @author drodriguezFDR
 * @date 03-30-2023
*/

const SignIn = require('../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const mailosaurService = require('@ffn/automation-core/utils/mailosaur/email_handler.js')
const { globalPass1, inFlightUsers: { ahl } } = require('../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign Up with Growth integration', function () {
    this.retries(0)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4317076
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/GROWTH-2654'
        this.currentTest.testId = 4317076
        this.tags = ['Achieve', 'signUp', 'sign_up_growth', 'pending_acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('New achieve user using Sign up and redirects to Growth', async () => {
        let newUser = mailosaurService.generateTeamEmail('acx_automation')

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(ahl.userEmail)

        const signUpPage = await passwordPage.goToSignUp()
        const offersPage = await signUpPage.doAchieveSignUpAndContinue(newUser, globalPass1)

        await offersPage.isDisplayed()
        await offersPage.verifyWelcomeBanner()

        //Verifying Growth redirection to start Growth flow
        const mpProductPickerPage = await offersPage.inflightSection.goToExploreYourOptions()
        await mpProductPickerPage.isPageDisplayed()
    })
})