/**
 * @author drodriguezFDR
 * @date 07-04-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const DebtPayoffCalculatorMXPPage = require('../../../../../../../../pages/dotcom/debt_payoff_calculator/debt_payoff_calculator_mxp_page.js')
const mxpDataGenerator = require('../../../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const { campaigns, experimentalFlags } = require('../../../../../../../../data/dotcom/achieve_data.js')

describe('MXP - UTMs', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/11226897
        this.currentTest.testId = 11226897
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP - Debt Checkup flow - Organic UTMs are added to the onboarding process', async () => {
        const debtPayoffCalculatorMXPPage = new DebtPayoffCalculatorMXPPage()
        await debtPayoffCalculatorMXPPage.navigate(experimentalFlags.none)
        const usedParameters = await debtPayoffCalculatorMXPPage.getParametersFromStringUrl(campaigns.mxpOrganic)
        const mxpSignUpPage = await debtPayoffCalculatorMXPPage.navigateToSignUp()
        await mxpSignUpPage.isDisplayed()

        const newUser = mxpDataGenerator.generateNewUserDataWithoutFullname()
        const mxpCreateProfilePage = await mxpSignUpPage.doMXPSignUpAndContinue(newUser.email, newUser.password)
        await mxpCreateProfilePage.isDisplayed()
        await mxpCreateProfilePage.validateUrlParameters(usedParameters)

    })
})