/**
 * @author drodriguezFDR
 * @date 04-10-2024
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { globalPass1, users: { userWithAllOffers } } = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP - Onboarding page', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9966738
        this.currentTest.testId = 9966738
        this.tags = ['MXP', 'acx_mxp_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Overview - Verifying Future debt payments section with AR offer', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(userWithAllOffers.email)
        const mxpOverviewPage = await passwordPage.doSignInAndGoToMXPDashboard(globalPass1)
        await mxpOverviewPage.isDisplayed()

        const learnHowItWorksPage = await mxpOverviewPage.barGraphSectionPage.goToLearnHowItWorks()
        await learnHowItWorksPage.isDisplayed()

        await mxpOverviewPage.setCreditAndLoanInfo(userWithAllOffers.offers)
        let userData = await mxpOverviewPage.getCreditAndLoanInfo()

        await learnHowItWorksPage.cfosDebtFutureSection.validateSectionContent(userData.cfosDataBasedAR, userData.loanOffers.ar)

        //Validating links
        await learnHowItWorksPage.cfosDebtFutureSection.verifyHowAreTheseNumbersLink()

    })
})