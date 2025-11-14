/**
 * @author drodriguezFDR
 * @date 05-08-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const DebtPayoffCalculatorMXPPage = require('../../../../../../pages/dotcom/debt_payoff_calculator/debt_payoff_calculator_mxp_page')
const { generateNewUserData } = require('../../../../../../data/acx_auth/data_utils')
const { experimentalFlags } = require('../../../../../../data/dotcom/achieve_data')

describe('ADA Validation - MXP Onboarding', function () {
    this.retries(0)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10329957
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-1382'
        this.currentTest.testId = 10329957
        this.tags = ['Achieve', 'mxp_ada']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Onboarding - Create profile page - Accesibility test', async () => {
        const debtPayoffCalculatorMXPPage = new DebtPayoffCalculatorMXPPage()
        await debtPayoffCalculatorMXPPage.navigate(experimentalFlags.devqa)
        const mxpSignUpPage = await debtPayoffCalculatorMXPPage.navigateToSignUp()
        await mxpSignUpPage.isDisplayed()

        const newUser = await generateNewUserData()
        const mxpCreateProfilePage = await mxpSignUpPage.doMXPSignUpAndContinue(newUser.email, newUser.password)
        await mxpCreateProfilePage.isDisplayed()

        await mxpCreateProfilePage.runAccessibilityTest('mxp_create_profile_page')
    })
})