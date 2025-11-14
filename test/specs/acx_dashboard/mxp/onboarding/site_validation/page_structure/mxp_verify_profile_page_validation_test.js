/**
 * @author drodriguezFDR
 * @date 05-10-2024
*/

const mxpDataGenerator = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { onbardingUserInVerifyProfile } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP Onboarding - Login', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10848812
        this.currentTest.testId = 10848812
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Onboarding - Verify profile page structure', async () => {
        //Generating data
        const userData = mxpDataGenerator.generateNewUserDataWithoutFullname()

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(onbardingUserInVerifyProfile.email)
        const mxpCreateProfilePage = await passwordPage.doSignInAndGoToMXPCreateProfile(globalPass1)
        await mxpCreateProfilePage.isDisplayed()
        const mxpVerifyProfilePage = await mxpCreateProfilePage.fillCreateProfileFormAndContinue(userData.phoneNumber, userData.dob)
        await mxpVerifyProfilePage.isDisplayed()

        //Page validation
        await mxpVerifyProfilePage.validatePageStructure(false)
        await mxpVerifyProfilePage.footerSection.validateMXPFooter()

    })
})