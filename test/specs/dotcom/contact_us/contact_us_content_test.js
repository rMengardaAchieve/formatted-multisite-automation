/**
 * @author mhuang
 * @date 11-28-2022
*/

const ContactUsPage = require('../../../../pages/dotcom/contact_us/contact_us_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Contact Us Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3311952
        this.currentTest.testId = 3311952
        this.tags = ['Achieve', 'Contact', 'content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Contact Us - Text Validation', async () => {
        const contactUsPage = new ContactUsPage()
        await contactUsPage.navigate()
        await contactUsPage.validateContactUsPageStaticContent()
    })
})