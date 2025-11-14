/**
 * @author drodriguezFDR
 * @date 07-18-2022
 */

const HomeEquityPage = require('../../../../../pages/dotcom/products/home_equity/home_equity_page.js')
const achieveData = require('../../../../../data/dotcom/achieve_data.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Home Equity Hero Slider section', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2424700
        this.currentTest.testId = 2424700
        this.tags = ['Achieve', 'Product Hero Flow']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Home Equity resolve Hero Slider section test', async () => {
        const homeEquityPage = new HomeEquityPage()
        await homeEquityPage.navigate()

        await homeEquityPage.hero.validateContent()
        await homeEquityPage.hero.validateSliderUsingKeyboard()
        await homeEquityPage.hero.validateSliderUsingClick()
        const mpLanding =
            await homeEquityPage.hero.validateHrefAndSubmit()
        await mpLanding.verifyMpLandingPage(achieveData.products.helLoan, true)
    })
})
