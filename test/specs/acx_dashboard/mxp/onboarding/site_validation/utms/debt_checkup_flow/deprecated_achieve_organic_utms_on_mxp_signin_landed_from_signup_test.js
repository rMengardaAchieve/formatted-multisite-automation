/**
 * @author drodriguezFDR
 * @date 07-04-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const DebtPayoffCalculatorMXPPage = require('../../../../../../../../pages/dotcom/debt_payoff_calculator/debt_payoff_calculator_mxp_page.js')
const { globalPass1, users: { userWithAllOffers } } = require('../../../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()
const { campaigns, experimentalFlags } = require('../../../../../../../../data/dotcom/achieve_data.js')

describe('MXP - UTMs', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/11226904
        this.currentTest.testId = 11226904
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP - Debt Checkup flow - Organic UTMs are added to the sign in page and sent to MXP ', async () => {
        const debtPayoffCalculatorMXPPage = new DebtPayoffCalculatorMXPPage()
        await debtPayoffCalculatorMXPPage.navigate(experimentalFlags.none)
        const usedParameters = await debtPayoffCalculatorMXPPage.getParametersFromStringUrl(campaigns.mxpOrganic)

        const mxpSignUpPage = await debtPayoffCalculatorMXPPage.navigateToSignUp()
        await mxpSignUpPage.isDisplayed()
        const signInPage = await mxpSignUpPage.goToSignIn()
        await signInPage.isDisplayed()
        //await signInPage.validateUrlParameters(usedParameters)

        //Verify we are keeping parameters after sign in
        const passwordPage = await signInPage.doSignInWithPassword(userWithAllOffers.email)
        const mxpOverviewPage = await passwordPage.doSignInAndGoToMXPDashboard(globalPass1)
        await mxpOverviewPage.isDisplayed()
        await mxpOverviewPage.validateUrlParameters(usedParameters)
    })
})