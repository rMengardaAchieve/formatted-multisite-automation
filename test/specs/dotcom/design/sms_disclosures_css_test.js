/**
 * @author mhuang
 * @date 11-11-2022
*/

const SMSDisclosuresPage = require('../../../../pages/dotcom/sms_disclosures/sms_disclosures_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate SMS Disclosures style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3311958
        this.currentTest.testId = 3311958
        this.tags = ['SMS', 'Style']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate SMS Disclosures CSS style', async () => {
        const smsDisclosuresPage = new SMSDisclosuresPage()
        await smsDisclosuresPage.navigate()
        await smsDisclosuresPage.validateCssStyle()
    })
})