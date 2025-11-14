/**
 * @author mhuang
 * @date 02-20-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AuthorsContentPage = require('../../../../pages/dotcom/authors/authors_content_page.js')

describe('Validate Authors Content Page CTA Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9214132
        this.currentTest.testId = 9214132
        this.tags = ['Achieve', 'Authors Content', 'CTA12']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Authors Content Page - CTA Validation', async () => {
        const authorsContentPage = new AuthorsContentPage()
        await authorsContentPage.navigate()
        await authorsContentPage.validateCTA()
    })
})