/**
 * @author drodriguezFDR
 * @date 12-26-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { inFlightUsers: { noOffers } } = require('../../../../../data/acx_auth/login_data.js').getUsers()
const performanceScore = require('../../../../../data/acx_dashboard/achieve/dashboard_data.js').performanceScore.noOffers

describe('Lighthouse performance - Prospect user without offers', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8392952
        this.currentTest.testId = 8392952
        this.tags = ['Achieve', 'signIn', 'dashboard_performance']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Lighthouse performance - Prospect user (NO OFFER)', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordlessPage = await signInPage.doSignInPasswordless(noOffers.passwordlessUser)
        const offersPage = await passwordlessPage.fillCodeAndContinueToPxpReviewVerification(await passwordlessPage.getOtpCodeFromEmail())
        await offersPage.isDisplayed()

        //Cards visibility
        await offersPage.verifyAplMemberCardIsNotVisible()
        await offersPage.verifyAhlMemberCardIsNotVisible()
        await offersPage.verifyNoOffersCardIsDisplayed()

        //Lighthouse performance
        await offersPage.initializePerformanceAudit()
        await offersPage.verifyPerformanceScore(offersPage.pagePath, performanceScore.minScore)

    })

    after(async () => {
        await browser.disablePerformanceAudits()
    })
})