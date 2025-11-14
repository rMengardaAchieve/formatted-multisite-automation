/**
 * @author drodriguezFDR
 * @date 07-21-2022
*/

const AboutUsPage = require('../../../../pages/dotcom/about_us/about_us_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('About Us - CTA Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2443594
        this.currentTest.testId = 2443594
        this.tags = ['Achieve','cta']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('About Us - CTA validation', async () => {
        const aboutUsPage = new AboutUsPage()
        await aboutUsPage.navigate()
        await aboutUsPage.validatePageCTA()
    })
})