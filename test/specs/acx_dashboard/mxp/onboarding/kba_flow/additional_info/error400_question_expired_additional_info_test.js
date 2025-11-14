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
        // https://ffn.testrail.io/index.php?/cases/view/12096169
        this.currentTest.testId = 12096169
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP KBA - Additional info - 400 Error - Could not verify your identity for expired questions', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(additionalInfo.additionalInfo400QuestionsExpiredError.email)
        const mxpCreateProfilePage = await passwordPage.doSignInAndGoToMXPCreateProfile(globalPass1)
        await mxpCreateProfilePage.isDisplayed()
        const mxpAdditionalInfoPage = await mxpCreateProfilePage.fillCreateProfileFormAndContinueToAdditionalInfo(additionalInfo.additionalInfo400QuestionsExpiredError.phone, additionalInfo.additionalInfo400QuestionsExpiredError.dob)
        await mxpAdditionalInfoPage.isDisplayed()
        await mxpAdditionalInfoPage.fillFormAndVerifySpinwheelError(additionalInfo.additionalInfo400QuestionsExpiredError)

    })
})