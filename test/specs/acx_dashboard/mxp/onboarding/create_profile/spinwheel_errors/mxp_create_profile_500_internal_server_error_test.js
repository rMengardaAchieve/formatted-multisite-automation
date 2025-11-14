/**
 * @author drodriguezFDR
 * @date 04-19-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, errorCases: { initProfile500InternalError } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_mocked_users.js').getUsers()

describe('MXP Onboarding - Spinwheel errors', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10108606
        this.currentTest.testId = 10108606
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }

    })

    it('MXP Onboarding - Create profile - 500 internal server error', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(initProfile500InternalError.email)
        const mxpCreateProfilePage = await passwordPage.doSignInAndGoToMXPCreateProfile(globalPass1)
        await mxpCreateProfilePage.isDisplayed()
        await mxpCreateProfilePage.fillCreateProfileFormAndContinue(initProfile500InternalError.phone, initProfile500InternalError.dob)

        //Verify ERROR 500 Modal
        await mxpCreateProfilePage.error500Modal.validateModalContentForCreateProfile()
        await mxpCreateProfilePage.error500Modal.validateCloseCta()
        await mxpCreateProfilePage.submitPrefilledForm()
        await mxpCreateProfilePage.error500Modal.validateGoBack()
        await mxpCreateProfilePage.isDisplayed()
    })
})