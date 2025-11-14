/**
 * @author drodriguez
 * @date 10/24/2025
*/

const GlossaryPage = require('../../../../pages/dotcom/glossary/glossary_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Glossary Page - Text Content Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/19945394
        this.currentTest.testId = 19945394
        this.tags = ['Achieve', 'Glossary', 'Text', 'content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Glossary Page - Validate Scrollbar', async () => {
        const glossaryPage = new GlossaryPage()

        await glossaryPage.navigate()
        await glossaryPage.pageIsDisplayed()
        await glossaryPage.verifyLetterScrollBar()
    })
})