/**
 * @author mhuang
 * @date 11-11-2022
*/

const SMSDisclosuresPage = require('../../../../pages/dotcom/sms_disclosures/sms_disclosures_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('SMS Disclosures Page - Structure test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3311959
        this.currentTest.testId = 3311959
        this.tags = ['SMS', 'structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('SMS Disclosures - Structure Test', async () => {
        const smsDisclosuresPage = new SMSDisclosuresPage()

        await smsDisclosuresPage.navigate()
        await smsDisclosuresPage.validatePageStructure(false)
    })
})