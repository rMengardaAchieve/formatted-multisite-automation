/**
 * @author mhuang
 * @date 02-09-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AuthorsContentPage = require('../../../../pages/dotcom/authors/authors_content_page.js')

describe('Validate Authors Content Page Content', function () {
    this.retries(2)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9214130
        this.currentTest.testId = 9214130
        this.tags = ['Achieve', 'Authors Content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Authors Content Page - Text Validation', async () => {
        const authorsContentgPage = new AuthorsContentPage()
        await authorsContentgPage.navigate()
        await authorsContentgPage.validateStaticContent()
    })
})