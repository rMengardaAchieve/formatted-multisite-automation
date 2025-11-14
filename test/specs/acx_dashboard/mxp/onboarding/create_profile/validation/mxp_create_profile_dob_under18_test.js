/**
 * @author mhuang
 * @date 03-11-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mxpDataGenerator = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const { generateRandomDOBUnder18 } = require('../../../../../../../utils/utils.js')

describe('MXP Sign Up - Under 18', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9679778
        this.currentTest.testId = 9679778
        this.tags = ['Achieve', 'MXP', 'mxp_onboarding']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }

    })

    it('MXP Create Profile - DOB Under 18 Validation', async () => {
        //Generating data
        const userData = mxpDataGenerator.generateNewUserDataWithoutFullname()
        const mxpCreateProfiePage = await mxpDataGenerator.createMXPSignUpFromEmailOnlySignup(userData)
        await mxpCreateProfiePage.isDisplayed()

        await mxpCreateProfiePage.validateDOBUnder18(generateRandomDOBUnder18(), userData.phoneNumber)
    })
})