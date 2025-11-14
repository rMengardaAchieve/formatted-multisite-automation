/**
 * @author drodriguezFDR
 * @date 12-27-2023
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { apl } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Logout - APL Dashboard', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8328288
        this.currentTest.testId = 8328288
        this.tags = ['Achieve', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('APL Portal logout - Verifying logout destination', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(apl.user.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(apl.user.pass)
        await productsPage.isDisplayed()

        //Going to Member dashboard
        const personalLoanPage = await productsPage.verifyAplMemberCardContent()
        await personalLoanPage.verifyUserHasLoggedIn()

        //Verifying Sign out redirection
        const achieveHomePage = await personalLoanPage.doSignout()
        await achieveHomePage.isDisplayed()

    })
})