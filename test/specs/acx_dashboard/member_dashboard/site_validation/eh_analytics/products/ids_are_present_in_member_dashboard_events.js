/**
 * @author drodriguezFDR
 * @date 09-16-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { apl } } = require('../../../../../../../data/acx_auth/login_data.js').getUsers()

describe('Member Dashboard - Products page', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/12393911
        this.currentTest.testId = 12393911
        this.tags = ['apl', 'member', 'acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Tracking events - Ids object content is filled as expected', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()
        await browser.setupInterceptor() //No wait needed

        //Verifying login
        const ids = await signInPage.getIdsFromTracking()

        const passwordPage = await signInPage.doSignInWithPassword(apl.user.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(apl.user.pass)
        await productsPage.isDisplayed()

        //Starting interceptor setup
        await productsPage.resetInterceptor(true)
        await productsPage.headerSection.validateIdsFromTracking(ids)

    })
})