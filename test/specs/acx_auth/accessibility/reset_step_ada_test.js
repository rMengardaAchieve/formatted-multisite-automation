/**
 * @author drodriguezFDR
 * @date 10-28-2022
*/

const SignIn = require('../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { users: { resetEmail } } = require('../../../../data/acx_auth/login_data.js').getUsers()

let newPass = '1232423'

describe('ADA Validation - Reset password step 1', function () {
    this.retries(0)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6430095
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-1382'
        this.currentTest.testId = 6430095
        this.tags = ['Achieve', 'reset_password', 'auth_web_ada']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Reset password Step 1 - Accessibility test', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Step 1    
        const passwordPage = await signInPage.doSignInWithPassword(resetEmail)
        const resetPasswordPage = await passwordPage.goToResetPasswordPage()
        await resetPasswordPage.isDisplayed()
        await resetPasswordPage.runAccessibilityTest('acx_auth_reset_step1')

        //Step 2
        const confirmResetPass = await resetPasswordPage.confirmResetPasswordEmail()
        await confirmResetPass.isDisplayed()
        await resetPasswordPage.runAccessibilityTest('acx_auth_reset_step2')

        //Step 3
        const setPasswordPage = await confirmResetPass.confirmEmailAndGoToUrl()
        await resetPasswordPage.runAccessibilityTest('acx_auth_reset_step3')
        const successResetPage = await setPasswordPage.setNewPassword(newPass)

        //Step 4
        await successResetPage.isDisplayed()
        await resetPasswordPage.runAccessibilityTest('acx_auth_reset_step4')
    })
})