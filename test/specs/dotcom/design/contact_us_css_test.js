/**
 * @author mhuang
 * @date 12-27-22
*/

const ContactUsPage = require('../../../../pages/dotcom/contact_us/contact_us_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Contact Us style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3311953
        this.currentTest.testId = 3311953
        this.tags = ['Achieve','Style', 'Contact Us']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Contact Us CSS style', async () => {
        const contactUsPage = new ContactUsPage()
        await contactUsPage.navigate()
        await contactUsPage.validateCssStyle()
    })
})