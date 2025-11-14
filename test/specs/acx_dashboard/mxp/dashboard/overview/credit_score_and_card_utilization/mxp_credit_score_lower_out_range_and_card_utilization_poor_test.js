/**
 * @author drodriguezFDR
 * @date 05-03-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, creditScoreAndUtilization } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_mocked_users.js').getUsers()

describe('MXP - Onboarding page', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/10301684
        this.currentTest.testId = 10301684
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Overview - Credit score (Lower-Out of range) and credit utilization (Poor) validation', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(creditScoreAndUtilization.csLowerOutOfRangeAndccUtilizationPoor.email)
        const mxpOverviewPage = await passwordPage.doSignInAndGoToMXPDashboard(globalPass1)
        await mxpOverviewPage.isDisplayed()

        //Getting API INFO
        await mxpOverviewPage.setCreditAndLoanInfo()
        let userData = await mxpOverviewPage.getCreditAndLoanInfo()

        await mxpOverviewPage.topTwoCardsSection.validateSectionContent(userData.spinwheelData.userCreditInfo)
    })
})