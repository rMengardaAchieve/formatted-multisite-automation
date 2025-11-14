/**
 * @author mhuang
 * @date 03-11-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mxpDataGenerator = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const { generateInvalidPhoneNumber } = require('../../../../../../../utils/utils.js')

describe('MXP Sign Up - Invalid Email', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9679777
        this.currentTest.testId = 9679777
        this.tags = ['Achieve', 'MXP', 'mxp_onboarding']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }

    })

    it('MXP Sign Up - Invalid Email Validation', async () => {
        //Generating data
        const userData = mxpDataGenerator.generateNewUserDataWithoutFullname()
        const mxpCreateProfiePage = await mxpDataGenerator.createMXPSignUpFromEmailOnlySignup(userData)
        await mxpCreateProfiePage.isDisplayed()

        await mxpCreateProfiePage.validateInvalidPhoneNumber(generateInvalidPhoneNumber())
    })
})