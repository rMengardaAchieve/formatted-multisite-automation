/**
 * @author drodriguezFDR
 * @date 09-02-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mxpDataGenerator = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')

describe('MXP - Emails', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/12156105
        this.currentTest.testId = 12156105
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Signup from start - User will not receive Verify account email', async () => {
        const userData = mxpDataGenerator.generateNewUserDataWithoutFullname()

        //Generating data
        const mxpCreateProfilePage = await mxpDataGenerator.createMXPSignUpFromEmailOnlySignup(userData)
        await mxpCreateProfilePage.isDisplayed()
        await mxpCreateProfilePage.verifyAccountEmailTemplate.verifyMXPAccountVerificationEmailAfterSignUp(false)

    })
})