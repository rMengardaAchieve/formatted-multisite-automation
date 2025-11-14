/**
 * @author drodriguezFDR
 * @date 07-18-2022
 */

const PersonalLoansPage = require('../../../../../pages/dotcom/products/personal_loans/personal_loans_page.js')
const achieveData = require('../../../../../data/dotcom/achieve_data.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Personal Loans Hero Slider section', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2424702
        this.currentTest.testId = 2424702
        this.tags = ['Achieve', 'Product Hero Flow']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Personal Loans resolve Hero Slider section test', async () => {
        const personalLoansPage = new PersonalLoansPage()
        await personalLoansPage.navigate()
        await personalLoansPage.heroSliderSection.validateContent()
        await personalLoansPage.heroSliderSection.validateSliderUsingKeyboard()
        await personalLoansPage.heroSliderSection.validateSliderUsingClick()
        const mpLanding =
            await personalLoansPage.heroSliderSection.validateHrefAndSubmit()
        await mpLanding.verifyMpLandingPage(
            achieveData.products.personalLoan,
            true
        )
    })
})
