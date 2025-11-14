/**
 * @author mhuang
 * @date 02-20-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AuthorsContentPage = require('../../../../pages/dotcom/authors/authors_content_page')

describe('Authors Content Page Structure Validation', function () {
    this.retries(0)

    beforeEach(async function () {
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-5709'
        // https://ffn.testrail.io/index.php?/cases/view/9214131
        this.currentTest.testId = 9214131
        this.tags = ['Achieve', 'Authors Content', 'Structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Authors Content Page - Page Structure Test', async () => {
        const authorsContentPage = new AuthorsContentPage()
        await authorsContentPage.navigate()
        await authorsContentPage.validatePageStructure()
    })
})