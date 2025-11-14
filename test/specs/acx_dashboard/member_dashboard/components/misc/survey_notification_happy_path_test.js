/**
 * @author drodriguezFDR
 * @date 05-24-2023
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { apl } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()
const { flags } = require('../../../../../../data/acx_dashboard/shared_dashboard_data.js')

describe('Survey - APL users', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4788300
        this.currentTest.testId = 4788300
        this.tags = ['Achieve', 'apl', 'survey', 'acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Happy path - Survey behavior', async () => {

        const signInPage = new SignIn()
        //Flag = true
        await signInPage.navigateAddingQueryParameter(flags.surveyFlgOn)

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(apl.user.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(apl.user.pass)
        await productsPage.isDisplayed()

        //Survey visibility
        await productsPage.surveySection.verifySurveyContent()

        //Going to survey and complete
        const surveyPage = await productsPage.surveySection.goToSurvey()
        await surveyPage.isDisplayed()

        /* 
        WE CANNOT SUBMIT FORM BECAUSE WE ARE USING PROD SURVEY
        await surveyPage.completeSurveyForm()
        await dashboardPage.surveySection.verifySurveyWasSubmitted()
        */

    })
})