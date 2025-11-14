/**
 * @author drodriguezFDR
 * @date 08-30-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, kba: { additionalInfo } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_mocked_users.js').getUsers()

describe('MXP Onboarding - Login', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/12096171
        this.currentTest.testId = 12096171
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP KBA - Additional info - 500 Error - Server error modal', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(additionalInfo.additionalInfo500Error.email)
        const mxpCreateProfilePage = await passwordPage.doSignInAndGoToMXPCreateProfile(globalPass1)
        await mxpCreateProfilePage.isDisplayed()
        const mxpAdditionalInfoPage = await mxpCreateProfilePage.fillCreateProfileFormAndContinueToAdditionalInfo(additionalInfo.additionalInfo500Error.phone, additionalInfo.additionalInfo500Error.dob)
        await mxpAdditionalInfoPage.isDisplayed()
        await mxpAdditionalInfoPage.fillFormAndContinue(additionalInfo.additionalInfo500Error)

        //Verify ERROR 500 Modal
        await mxpAdditionalInfoPage.error500Modal.validateModalContentForVerifyConfirmProfile()
        await mxpAdditionalInfoPage.error500Modal.validateCloseCta()
        await mxpAdditionalInfoPage.submitPrefilledForm()
        await mxpAdditionalInfoPage.error500Modal.validateGoBack()
        await mxpAdditionalInfoPage.isDisplayed()

    })
})