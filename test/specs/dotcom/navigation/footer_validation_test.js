/**
 * @author drodriguezFDR
 * @date 07-18-2022
*/

const HomePage = require('../../../../pages/dotcom/home/home_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Footer Content Test', function () {

    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2216343
        this.currentTest.testId = 2216343
        this.tags = ['Achieve', 'regression', 'sanity', 'footer']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }

    })

    it('Footer Content Validation', async () => {

        const homePage = await new HomePage()
        await homePage.navigate()
        await homePage.footerComponent.validateFooterRoutes()
    })
})