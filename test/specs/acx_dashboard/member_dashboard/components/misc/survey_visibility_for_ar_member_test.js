/**
 * @author drodriguezFDR
 * @date 02-07-2024
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { memberUsers: { ar } } = require('../../../../../../data/acx_auth/login_data.js').getUsers()
const { flags } = require('../../../../../../data/acx_dashboard/shared_dashboard_data.js')

describe('Alchemer Survey', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8982938
        this.currentTest.testId = 8982938
        this.tags = ['Achieve', 'apl', 'survey', 'acx_dash_dev', 'acx_dash_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Alchemer Survey - Visibility for AR member users ', async () => {

        const signInPage = new SignIn()

        //Flag = false
        await signInPage.navigateAddingQueryParameter(flags.surveyFlgOff)

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(ar.userWithSettlement.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(ar.userWithSettlement.pass)
        await productsPage.isDisplayed()

        //Survey visibility
        await productsPage.surveySection.verifySurveyDoesNotExist(true)

        //Flag = true
        await productsPage.navigateAddingQueryParameter(flags.surveyFlgOn)
        await productsPage.isDisplayed()

        //Survey Visibility
        await productsPage.surveySection.verifySurveyContent()
    })
})