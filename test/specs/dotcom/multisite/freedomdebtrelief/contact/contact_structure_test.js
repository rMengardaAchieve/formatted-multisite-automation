/**
 * @author drodriguez
 * @date 10-30-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const ContactPage = require('../../../../../../pages/dotcom/multisite/freedom_debt_relief/contact/fdr_contact_page.js')

describe('Contact page validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/20052315
        this.currentTest.testId = 20052315
        this.tags = ['FDR', 'contact', 'structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Contact page - Structure Validation', async () => {
        const contactPage = new ContactPage()
        await contactPage.navigate()
        await contactPage.pageIsDisplayed()
        await contactPage.validatePageStructure()
    })
})