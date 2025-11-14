/**
 * @author drodriguezFDR
 * @date 04-16-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const DebtPayoffCalculatorMXPPage = require('../../../../../../../../pages/dotcom/debt_payoff_calculator/debt_payoff_calculator_mxp_page.js')
const mxpDataGenerator = require('../../../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const { getVerificationCodeFromSMS } = require('../../../../../../../../utils/apis/hub/sms_api.js')
const { campaigns } = require('../../../../../../../../data/dotcom/achieve_data.js')

describe('MXP - UTMs', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10035642
        this.currentTest.testId = 10035642
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP - Debt Checkup flow - Campaign UTMs are present through all onboarding until overview page', async () => {
        const debtPayoffCalculatorMXPPage = new DebtPayoffCalculatorMXPPage()
        await debtPayoffCalculatorMXPPage.navigateAddingQueryParameter(campaigns.mxp)
        const usedParameters = await debtPayoffCalculatorMXPPage.getParametersFromStringUrl(campaigns.mxp)
        const mxpSignUpPage = await debtPayoffCalculatorMXPPage.navigateToSignUp()
        await mxpSignUpPage.isDisplayed()

        const newUser = mxpDataGenerator.generateNewUserDataWithoutFullname()
        const mxpCreateProfilePage = await mxpSignUpPage.doMXPSignUpAndContinue(newUser.email, newUser.password)
        await mxpCreateProfilePage.isDisplayed()
        await mxpCreateProfilePage.validateUrlParameters(usedParameters)

        const mxpVerifyProfilePage = await mxpCreateProfilePage.fillCreateProfileFormAndContinue(newUser.phoneNumber, newUser.dob)
        await mxpVerifyProfilePage.isDisplayed()
        await mxpVerifyProfilePage.validateUrlParameters(usedParameters)

        const mxpConfirmProfilePage = await mxpVerifyProfilePage.fillOTPAndContinue(await getVerificationCodeFromSMS(newUser.phoneNumber))
        await mxpConfirmProfilePage.isDisplayed()
        await mxpConfirmProfilePage.validateUrlParameters(usedParameters)
        const mxpOverviewPage = await mxpConfirmProfilePage.fillFormAndContinue()

        await mxpOverviewPage.interstitialLoadingStep.isDisplayed()
        await mxpOverviewPage.isDisplayed()
        await mxpOverviewPage.validateUrlParameters(usedParameters)
    })
})