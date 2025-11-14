/**
 * @author drodriguezFDR
 * @date 12-05-2024
*/

const mxpDataGenerator = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { onbardingUserInVerifyProfile } } = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP Onboarding - Verify profile', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/13655538
        this.currentTest.testId = 13655538
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Verify Profile - Content validation', async () => {
        const userData = mxpDataGenerator.generateNewUserDataWithoutFullname()

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(onbardingUserInVerifyProfile.email)
        const mxpCreateProfilePage = await passwordPage.doSignInAndGoToMXPCreateProfile(globalPass1)
        await mxpCreateProfilePage.isDisplayed()
        const mxpVerifyProfilePage = await mxpCreateProfilePage.fillCreateProfileFormAndContinue(userData.phoneNumber, userData.dob)
        await mxpVerifyProfilePage.isDisplayed()
        await mxpVerifyProfilePage.validateContent()

    })
})