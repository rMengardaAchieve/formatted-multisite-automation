/**
 * @author drodriguezFDR
 * @date 08-23-2023
*/

const SignInPage = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page')
const AHLPortalAdditionalInfoPage = require('../../../../../pages/external_sites/achieve_loans/portal/achieveloans_portal_additional_info_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { inFlightUsers: { ahl } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign in redirection', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5510377
        this.currentTest.testId = 5510377
        this.tags = ['Achieve', 'ahl', 'site_validation', 'pending_acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Non active AHL-inflight user lands on AHL portal after signin redirection', async () => {
        const portalAdditionalInfoPage = new AHLPortalAdditionalInfoPage()
        const signInPage = new SignInPage()
        //Going to AHL Portal without session and verifying user land on signIn
        await portalAdditionalInfoPage.navigate()
        await signInPage.isDisplayed()
        //Getting Parameters
        let currentQueryParams = await signInPage.getParametersFromStringUrl()

        //Refreshing
        await browser.refresh()
        await signInPage.isDisplayed()
        let queryParamsAfterRefresh = await signInPage.getParametersFromStringUrl()

        //Verifying URL Parameters are present after refresh
        await signInPage.validateUrlParameters(currentQueryParams, queryParamsAfterRefresh, ['silentsignin'])

        //Doing login and verifying 
        const passwordlessPage = await signInPage.doSignInPasswordless(ahl.passwordlessEmail2.email)
        await passwordlessPage.fillCodeAndContinueToNextStep(await passwordlessPage.getOtpCodeFromEmail())

        //Verifying AHL portal page
        await portalAdditionalInfoPage.verifyUserHasLoggedIn()

    })
})