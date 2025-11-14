/**
 * @author drodriguez
 * @date 10/24/2025
*/

const GlossaryPage = require('../../../../pages/dotcom/glossary/glossary_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Glossary Page - Text Content Test', function () {
    this.retries(0)

    beforeEach(async function () {
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-5765'
        // https://ffn.testrail.io/index.php?/cases/view/19945393
        this.currentTest.testId = 19945393
        this.tags = ['Achieve', 'Glossary', 'Text', 'content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Glossary Page - Validate Page Text Content', async () => {
        const glossaryPage = new GlossaryPage()

        await glossaryPage.navigate()
        await glossaryPage.pageIsDisplayed()
        await glossaryPage.validateStaticContent()
    })
})