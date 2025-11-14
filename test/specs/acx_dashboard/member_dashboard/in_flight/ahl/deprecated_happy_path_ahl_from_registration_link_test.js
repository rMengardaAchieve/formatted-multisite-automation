/**
 * @author drodriguezFDR
 * @date 11-16-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AHLPortalAdditionalInfoPage = require('../../../../../../pages/external_sites/achieve_loans/portal/achieveloans_portal_additional_info_page.js')

describe('Sign In - AHL account with OTP', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6447713
        this.currentTest.testId = 6447713
        this.tags = ['Achieve', 'signIn', 'prospect', 'ahl', 'passwordless', 'pending_acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('In-flight (AHL) - Happy path login using AHL registration link', async () => {
        const ahlPortalAdditionalInfo = new AHLPortalAdditionalInfoPage
        const passwordlessPage = await ahlPortalAdditionalInfo.navigatetoRegistrationLinkSTG()

        await passwordlessPage.fillCodeAndContinueToNextStep(await passwordlessPage.getOtpCodeFromEmail())
        await ahlPortalAdditionalInfo.verifyUserHasLoggedIn()

    })
})