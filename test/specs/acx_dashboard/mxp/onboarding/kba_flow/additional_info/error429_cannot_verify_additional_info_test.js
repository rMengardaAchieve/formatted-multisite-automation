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
        // https://ffn.testrail.io/index.php?/cases/view/12096170
        this.currentTest.testId = 12096170
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP KBA - Additional info - 429 Error - Cant verify at this time for too many requests', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(additionalInfo.additionalInfo429Error.email)
        const mxpCreateProfilePage = await passwordPage.doSignInAndGoToMXPCreateProfile(globalPass1)
        await mxpCreateProfilePage.isDisplayed()
        const mxpAdditionalInfoPage = await mxpCreateProfilePage.fillCreateProfileFormAndContinueToAdditionalInfo(additionalInfo.additionalInfo429Error.phone, additionalInfo.additionalInfo429Error.dob)
        await mxpAdditionalInfoPage.isDisplayed()
        const cantVerifyAtThisTimePage = await mxpAdditionalInfoPage.fillFormAndGoToCantVerifyAtThisTime(additionalInfo.additionalInfo429Error)
        await cantVerifyAtThisTimePage.isDisplayed()

    })
})