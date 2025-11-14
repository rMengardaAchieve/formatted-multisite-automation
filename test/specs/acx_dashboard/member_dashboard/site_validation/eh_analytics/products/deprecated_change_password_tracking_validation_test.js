/**
 * @author drodriguezFDR
 * @date 11-17-2023
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { ahl } } = require('../../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Site validation test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6458623
        this.currentTest.testId = 6458623
        this.tags = ['Achieve', 'site_validation', 'md_eh_tracking', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('EH Tracking - Change password', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(ahl.user.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(ahl.user.pass)
        await productsPage.isDisplayed()

        //Starting interceptor setup
        await browser.setupInterceptor() //No wait needed        
        await productsPage.headerSection.goToChangePasswordModal()
        await productsPage.headerSection.verifyChangePasswordHeaderTracking()

        //Verifying Change password modal
        await productsPage.changePasswordModal.verifyChangePasswordModalTracking()

    })
})