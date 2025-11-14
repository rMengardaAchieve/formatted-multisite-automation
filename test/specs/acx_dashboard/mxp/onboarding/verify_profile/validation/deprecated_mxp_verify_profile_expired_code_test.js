/**
 * @author mhuang
 * @date 03-11-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const DebtPayoffCalculatorMXPPage = require('../../../../../../pages/dotcom/debt_payoff_calculator/debt_payoff_calculator_mxp_page')
const { generateNewUserData } = require('../../../../../../data/acx_auth/data_utils')
const { getVerificationCodeFromSMS } = require('../../../../../../utils/apis/hub/sms_api')
const { experimentalFlags } = require('../../../../../../data/dotcom/achieve_data')

describe('MXP Verify Profile - Expired Code', function () {
    this.retries(0)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9679782
        this.currentTest.testId = 9679782
        this.tags = ['Achieve', 'deprecated_MXP', 'mxp_verify_profile_expired_code']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Verify Profile - Expired Code Validation', async () => {
        const debtPayoffCalculatorMXPPage = new DebtPayoffCalculatorMXPPage()
        await debtPayoffCalculatorMXPPage.navigate(experimentalFlags.devqa)
        const mxpSignUpPage = await debtPayoffCalculatorMXPPage.navigateToSignUp()
        await mxpSignUpPage.isDisplayed()

        const newUser = await generateNewUserData()
        const mxpCreateProfilePage = await mxpSignUpPage.doMXPSignUpAndContinue(newUser.email, newUser.password)
        const mxpVerifyProfilePage = await mxpCreateProfilePage.fillCreateProfileFormAndContinue(newUser.phoneNumber, '01291998')
        await mxpVerifyProfilePage.isDisplayed()

        await mxpVerifyProfilePage.validateExpiredCode(await getVerificationCodeFromSMS(newUser.phoneNumber))
    })
})