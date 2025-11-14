/**
 * @author mhuang
 * @date 11-11-2022
*/

const SMSDisclosuresPage = require('../../../../pages/dotcom/sms_disclosures/sms_disclosures_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('SMS Disclosures Page - Text Content Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3311957
        this.currentTest.testId = 3311957
        this.tags = ['SMS', 'Text', 'content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('SMS Disclosures Page - Validate Page Text Content', async () => {
        const smsDisclosuresPage = new SMSDisclosuresPage()

        await smsDisclosuresPage.navigate()
        await smsDisclosuresPage.validateStaticContent()
    })
})