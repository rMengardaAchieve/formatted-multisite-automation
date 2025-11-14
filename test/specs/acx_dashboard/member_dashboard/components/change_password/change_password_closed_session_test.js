/**
 * @author drodriguezFDR
 * @date 10-18-2023
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { ar } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Dashboard - Change Password', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6085012
        this.currentTest.testId = 6085012
        this.tags = ['change_password', 'mobile_regression', 'acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Change password attempt is closing the user session', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Login with password account
        const passwordPage = await signInPage.doSignInWithPassword(ar.userWithoutSettlement.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(ar.userWithoutSettlement.pass)
        await productsPage.isDisplayed()

        await productsPage.headerSection.goToChangePasswordModal()
        const checkEmailPage = await productsPage.changePasswordModal.confirmModal()
        await checkEmailPage.isDisplayed()

        //Going to Dashboard page
        await productsPage.navigate()
        await signInPage.isDisplayed()

    })
})