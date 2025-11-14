/**
 * @author drodriguezFDR
 * @date 05-10-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { onbardingUserInCreateProfile } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP Onboarding - Login', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10848813
        this.currentTest.testId = 10848813
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Onboarding - Create profile page structure', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(onbardingUserInCreateProfile.email)
        const mxpCreateProfilePage = await passwordPage.doSignInAndGoToMXPCreateProfile(globalPass1)
        await mxpCreateProfilePage.isDisplayed()

        //Page validation
        await mxpCreateProfilePage.validatePageStructure(false)
        await mxpCreateProfilePage.footerSection.validateMXPFooter()

    })
})