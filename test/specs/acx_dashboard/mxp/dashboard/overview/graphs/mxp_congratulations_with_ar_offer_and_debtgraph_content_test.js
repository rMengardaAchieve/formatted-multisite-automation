/**
 * @author drodriguezFDR
 * @date 02-03-2025
*/

const SignIn = require('../../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { arOfferWithLowerCfosMonthlyPayment } } = require('../../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP - Onboarding page', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/15165718
        this.currentTest.testId = 15165718
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Overview - Congratulations content validation with AR offer using debtgraph (higher achieve payment)', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(arOfferWithLowerCfosMonthlyPayment.email)
        const mxpOverviewPage = await passwordPage.doSignInAndGoToMXPDashboard(globalPass1)
        await mxpOverviewPage.isDisplayed()

        await mxpOverviewPage.setCreditAndLoanInfo(arOfferWithLowerCfosMonthlyPayment.offers)
        let userData = await mxpOverviewPage.getCreditAndLoanInfo()

        await mxpOverviewPage.barGraphSectionPage.isDisplayed()
        await mxpOverviewPage.barGraphSectionPage.validateCongratsTitleForCfosLowerMonthlyPaymentCase(userData)
        await mxpOverviewPage.debtGraphSection.validateSectionContentFromOverviewCongrats(userData.cfosDataBasedAR, userData.loanOffers.ar)

        //Validating links
        await mxpOverviewPage.barGraphSectionPage.validateLinksForCfosGraphWithAR(arOfferWithLowerCfosMonthlyPayment.offers.arOfferObj.redirect_url)
    })
})