/**
 * @author drodriguezFDR
 * @date 05-31-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mxpDataGenerator = require('../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const { memberUsers: { ar } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('MXP Onboarding - Spinwheel errors', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10707957
        this.currentTest.testId = 10707957
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }

    })

    it('MXP Login - AR Customer user will land in Member Dashboard after sign in', async () => {

        //Generating data
        const mxpSignUpPage = await mxpDataGenerator.goToStartSignUpPage()
        const signInPage = await mxpSignUpPage.goToSignIn()
        await signInPage.isDisplayed()
        const passwordPage = await signInPage.doSignInWithPassword(ar.userWithoutSettlement.email)
        const doSignInAndGoToProducts = await passwordPage.doSignInAndGoToProducts(ar.userWithoutSettlement.pass)

        await doSignInAndGoToProducts.isDisplayed()

    })
})