/**
 * @author mhuang
 * @date 03-11-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mxpDataGenerator = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const { generateInvalidEmail } = require('../../../../../../../utils/utils.js')

describe('MXP Sign Up - Invalid Email', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9679774
        this.currentTest.testId = 9679774
        this.tags = ['Achieve', 'MXP', 'mxp_onboarding']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }

    })

    it('MXP Sign Up - Invalid Email Validation from debtCheckup page', async () => {
        //Generating data
        const mxpSignUpPage = await mxpDataGenerator.goToMXPCheckUpStep()

        await mxpSignUpPage.isDisplayed()
        await mxpSignUpPage.validateInvalidEmail(generateInvalidEmail(), 'Achieve123!')
    })
})