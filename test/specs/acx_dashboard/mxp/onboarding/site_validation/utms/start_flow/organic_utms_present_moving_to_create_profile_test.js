/**
 * @author drodriguezFDR
 * @date 07-03-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const { campaigns } = require('../../../../../../../../data/dotcom/achieve_data')
const MXPStartSignUpPage = require('../../../../../../../../pages/acx_dashboard/mxp/onboarding/start/mxp_start_page')
const mxpDataGenerator = require('../../../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator')

describe('MXP - UTMs', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/11210386
        this.currentTest.testId = 11210386
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP - Start flow - Organic UTM are present going to create profile', async () => {
        const userData = mxpDataGenerator.generateNewUserDataWithoutFullname()

        const mxpStartSignupPage = new MXPStartSignUpPage()
        await mxpStartSignupPage.navigate()
        const usedParameters = await mxpStartSignupPage.getParametersFromStringUrl(campaigns.mxpOrganic)

        const mxpCreateProfilePage = await mxpStartSignupPage.doSignUpAndContinueToCreateProfile(userData.email)
        await mxpCreateProfilePage.isDisplayed()
        await mxpCreateProfilePage.validateUrlParameters(usedParameters)

    })
})