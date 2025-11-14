/**
 * @author drodriguezFDR
 * @date 07-18-2022
 */

const DebtResolvePage = require('../../../../../pages/dotcom/products/debt_resolve/debt_resolve_page.js')
const achieveData = require('../../../../../data/dotcom/achieve_data.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Debt resolve Hero Slider section', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2424701
        this.currentTest.testId = 2424701
        this.tags = ['Achieve', 'Product Hero Flow']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Debt resolve Hero Slider section test', async () => {
        const debtResolvePage = new DebtResolvePage()
        await debtResolvePage.navigate()
        await debtResolvePage.hero.validateContent()
        await debtResolvePage.hero.validateSliderUsingKeyboard()
        await debtResolvePage.hero.validateSliderUsingClick()
        const mpLanding = await debtResolvePage.hero.validateHrefAndSubmit()
        await mpLanding.verifyMpLandingPage(achieveData.products.drLoan, true)
    })
})
