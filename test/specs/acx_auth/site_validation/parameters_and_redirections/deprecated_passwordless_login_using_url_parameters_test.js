/**
 * @author drodriguezFDR
 * @date 06-27-2023
*/

const SignIn = require('../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const utils = require('../../../../../utils/utils.js')
const AHLPortalAdditionalInfoPage = require('../../../../../pages/external_sites/achieve_loans/portal/achieveloans_portal_additional_info_page.js')
const { inFlightUsers: { ahl } } = require('../../../../../data/acx_auth/login_data.js').getUsers()

describe('Passwordless login using url parameter', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5067978
        this.currentTest.testId = 5067978
        this.tags = ['Achieve', 'signIn', 'auth_validation', 'pending_acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Passwordless AHL user login to ACX using destination url parameter', async () => {
        const urlDest = `?ct:${ahl.passwordlessEmail2.ct}&url=https://achieveloans.${utils.getEnvFixed()}.lndgcp.com/portal&silentsignin=true&utm_source=qa_test`

        const signInPage = new SignIn()
        const passwordlessPage = await signInPage.doSignInPasswordlessUsingQueryParams(urlDest, ahl.passwordlessEmail2.email)

        //Passwordless
        const usedParameters = await passwordlessPage.getParametersFromStringUrl(urlDest)
        await passwordlessPage.isDisplayed()
        await passwordlessPage.validateUrlParameters(usedParameters, null, ['silentsignin'])
        await passwordlessPage.fillCodeAndContinueToPxpReviewVerification(await passwordlessPage.getOtpCodeFromEmail())

        //User should go to Achieve loans page instead dashboard
        const achieveAdditionalInfoPage = new AHLPortalAdditionalInfoPage()
        await achieveAdditionalInfoPage.verifyUserHasLoggedIn()
        await passwordlessPage.validateUrlParametersAreNotPresent(usedParameters)

    })
})