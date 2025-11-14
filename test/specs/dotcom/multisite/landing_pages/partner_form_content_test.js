/**
 * @author rmengarda
 * @date 05-16-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const PartnerForm = require('../../../../../pages/dotcom/landing_pages/partner_form/partner_form_page.js')

describe('Validate Partner Form Landing Page Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17319445
        this.currentTest.testId = 17319445
        this.tags = ['Achieve', 'Partner Form', 'content', 'Landing Page']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Debt Resolution Landing page - Text Validation', async () => {
        const partnerFormPage = new PartnerForm()
        await partnerFormPage.navigate()
        await partnerFormPage.validateStaticContent()
    })
})