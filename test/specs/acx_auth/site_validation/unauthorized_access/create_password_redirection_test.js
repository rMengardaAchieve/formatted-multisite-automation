/**
 * @author drodriguezFDR
 * @date 07-27-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const CreatePasswordPage = require('../../../../../pages/acx_auth/main/reset_password/create_password_page.js')
const { users: { createPasswordForValidation1 } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('Site validation test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5405604
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-4518'
        this.currentTest.testId = 5405604
        this.tags = ['Achieve', 'site_validation', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Create password page -  Route access validation', async () => {
        //Verifying user with already password can't create password
        const createPasswordPage = new CreatePasswordPage(createPasswordForValidation1)
        await createPasswordPage.navigateAddingQueryParameter(`?email=${createPasswordForValidation1}`)
        await createPasswordPage.verifyUnauthorizedErrorModal()

        //Verifying user is redirected to sign in going to /create-password without email
        await createPasswordPage.navigateWithoutRequiredParameters()
        await createPasswordPage.verifyUnauthorizedErrorModal()
        const signInPage = await createPasswordPage.verifyBackToSignin()
        await signInPage.isDisplayed()
    })
})