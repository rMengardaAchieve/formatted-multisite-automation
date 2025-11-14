/**
 * @author mhuang
 * @date 03-11-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mxpDataGenerator = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')

describe('MXP Verify Profile - Bad Codes', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9679781
        this.currentTest.testId = 9679781
        this.tags = ['Achieve', 'MXP', 'mxp_onboarding']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Verify Profile - Bad Codes Validation', async () => {
        //Generating data
        const userData = mxpDataGenerator.generateNewUserDataWithoutFullname()
        const mxpVerifyProfilePage = await mxpDataGenerator.createMXPUserAndProfile(userData, true)

        await mxpVerifyProfilePage.isDisplayed()
        await mxpVerifyProfilePage.validateBadCodes()
    })
})