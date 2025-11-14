/**
 * @author rmengarda
 * @date 07-16-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const GoodAppPromonShieldPage = require('../../../../../pages/dotcom/landing_pages/good_app_promon_shield/good_app_promon_shield_page.js')

describe('Good App Promon Shield Page Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/18004432
        this.currentTest.testId = 18004432
        this.tags = ['Achieve', 'good app promon shield', 'content', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Good App Promon Shield - Content validation', async () => {
        const goodAppPromonShieldPage = new GoodAppPromonShieldPage
        await goodAppPromonShieldPage.navigate(null)
        await goodAppPromonShieldPage.isDisplayed()
        await goodAppPromonShieldPage.validateStaticContent()

    })
})