/**
 * @author drodriguezFDR
 * @date 07-03-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const { campaigns } = require('../../../../../../../../data/dotcom/achieve_data')
const MXPStartSignUpPage = require('../../../../../../../../pages/acx_dashboard/mxp/onboarding/start/mxp_start_page')
const { globalPass1, users: { userWithAllOffers } } = require('../../../../../../../../data/acx_dashboard/achieve/mxp/mxp_users.js').getUsers()

describe('MXP - UTMs', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/11226458
        this.currentTest.testId = 11226458
        this.tags = ['Achieve', 'MXP']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP - Start flow - Organic UTM are set present to back to Sign in or used already existing email', async () => {
        const mxpStartSignUpPage = new MXPStartSignUpPage()
        await mxpStartSignUpPage.navigateAddingQueryParameter(campaigns.mxp)
        await mxpStartSignUpPage.isDisplayed()
        const usedParameters = await mxpStartSignUpPage.getParametersFromStringUrl(campaigns.mxp)
        await mxpStartSignUpPage.validateUrlParameters(usedParameters)

        //Verifying Back to Sign in page
        const signInPage = await mxpStartSignUpPage.goToSignIn()
        await signInPage.isDisplayed()
        await mxpStartSignUpPage.validateUrlParameters(usedParameters)

        //Start page navigation
        await mxpStartSignUpPage.navigateAddingQueryParameter(campaigns.mxp)
        const auth0PasswordPage = await mxpStartSignUpPage.doSignUpForExistingPasswordAccount(userWithAllOffers.email)
        await auth0PasswordPage.isDisplayed()
        const mxpOverviewPage = await auth0PasswordPage.doSignInAndGoToMXPDashboard(globalPass1)

        //Verifying UTMs in overview
        await mxpOverviewPage.isDisplayed()
        await mxpOverviewPage.navigateAddingQueryParameter(campaigns.mxp)

    })
})