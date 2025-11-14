/**
 * @author drodriguezFDR
 * @date 09-02-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mxpDataGenerator = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')

describe('MXP - Emails', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/12155971
        this.currentTest.testId = 12155971
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Signup from debtCheckup - User will receive Verify account email and is able to active his account', async () => {

        const userData = mxpDataGenerator.generateNewUserDataWithoutFullname()

        //Generating data
        const mxpCreateProfilePage = await mxpDataGenerator.doMXPSignUpFromCheckUp(userData.email, userData.password)
        await mxpCreateProfilePage.verifyAccountEmailTemplate.verifyMXPAccountVerificationEmailAfterSignUp(true)
        await mxpCreateProfilePage.isDisplayed()

        await mxpCreateProfilePage.verifyAccountEmailTemplate.verifyMXPAccountContentAndVerifyAccount()

    })
})