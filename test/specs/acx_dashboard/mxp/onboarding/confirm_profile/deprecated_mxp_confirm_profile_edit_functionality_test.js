/**
 * @author mhuang
 * @date 03-11-2024
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { onbardingUserInConfirmProfile } } = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP Confirm Profile - Edit Functionality', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9679785
        this.currentTest.testId = 9679785
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Confirm Profile - Edit Functionality Validation', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(onbardingUserInConfirmProfile.email)
        const mxpConfirmProfilePage = await passwordPage.doSignInAndGoToMXPConfirmProfile(globalPass1)
        await mxpConfirmProfilePage.isDisplayed()
        await mxpConfirmProfilePage.validateEditFunctionality()
    })
})