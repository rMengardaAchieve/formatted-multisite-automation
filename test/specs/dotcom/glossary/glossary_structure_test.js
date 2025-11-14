/**
 * @author drodriguez
 * @date 10/24/2025
*/

const GlossaryPage = require('../../../../pages/dotcom/glossary/glossary_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Glossary Page - Structure test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/19945392
        this.currentTest.testId = 19945392
        this.tags = ['Achieve', 'Glossary', 'structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Glossary Page - Structure Test', async () => {
        const glossaryPage = new GlossaryPage()

        await glossaryPage.navigate()
        await glossaryPage.pageIsDisplayed()
        await glossaryPage.validatePageStructure(false)
    })
})