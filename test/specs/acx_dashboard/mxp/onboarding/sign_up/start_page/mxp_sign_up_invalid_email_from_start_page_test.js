/**
 * @author drodriguezFDR
 * @date 08-21-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mxpDataGenerator = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const { generateInvalidEmail } = require('../../../../../../../utils/utils.js')

describe('MXP Sign Up - Invalid Email', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/11961228
        this.currentTest.testId = 11961228
        this.tags = ['Achieve', 'MXP', 'mxp_onboarding']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }

    })

    it('MXP Sign Up - Invalid Email Validation from start page', async () => {
        //Generating data
        const mxpSignUpPage = await mxpDataGenerator.goToStartSignUpPage()

        await mxpSignUpPage.isDisplayed()
        await mxpSignUpPage.validateInvalidEmail(generateInvalidEmail())
    })
})