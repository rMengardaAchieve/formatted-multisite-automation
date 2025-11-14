/**
 * @author drodriguezFDR
 * @date 04-21-2023
*/

const SignIn = require('../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { inFlightUsers: { ahl } } = require('../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign Up - Content validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4507909
        this.currentTest.testId = 4507909
        this.tags = ['Achieve', 'signUp', 'content', 'pending_acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Sign Up form - Content validation', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(ahl.userEmail)
        const signUpPage = await passwordPage.goToSignUp()
        await signUpPage.validateContent()
        await signUpPage.validateTermsAndConditionLinksRedirection()
    })
})