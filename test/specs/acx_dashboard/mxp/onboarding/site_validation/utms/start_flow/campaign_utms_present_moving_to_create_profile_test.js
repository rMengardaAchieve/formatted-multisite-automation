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
        // https://ffn.testrail.io/index.php?/cases/view/11226459
        this.currentTest.testId = 11226459
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP - Start flow - Organic UTM are present going to create profile', async () => {
        const userData = mxpDataGenerator.generateNewUserDataWithoutFullname()
        //Start page
        const mxpStartSignUpPage = new MXPStartSignUpPage()
        await mxpStartSignUpPage.navigateAddingQueryParameter(campaigns.mxp)
        await mxpStartSignUpPage.isDisplayed()
        const usedParameters = await mxpStartSignUpPage.getParametersFromStringUrl(campaigns.mxp)
        await mxpStartSignUpPage.validateUrlParameters(usedParameters)
        const mxpCreateProfilePage = await mxpStartSignUpPage.doSignUpAndContinueToCreateProfile(userData.email)

        //Create profile
        await mxpCreateProfilePage.isDisplayed()
        await mxpCreateProfilePage.validateUrlParameters(usedParameters)

    })
})