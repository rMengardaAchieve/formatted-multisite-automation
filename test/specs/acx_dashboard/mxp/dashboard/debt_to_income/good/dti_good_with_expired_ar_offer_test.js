/**
 * @author drodriguezFDR
 * @date 02-28-2024
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { dti } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()
const dbData = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_db_data.js').getDbData()

describe('MXP - DTI Card', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/15690101
        this.currentTest.testId = 15690101
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Overview - DTI detailed result validation - Good state with expired AR offer', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        // Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(dti.good.dtiWithExpiredArOffer.email)
        const mxpOverviewPage = await passwordPage.doSignInAndGoToMXPDashboard(globalPass1)
        await mxpOverviewPage.isDisplayed()
        await mxpOverviewPage.dtiCalculationCard.isDisplayed()
        const mxpDebtToIncomePage = await mxpOverviewPage.dtiCalculationCard.goToDtiPage()
        await mxpDebtToIncomePage.isDisplayedWithResults()
        await mxpDebtToIncomePage.validateDtiResultDetails(dbData.dti.good)

    })
})