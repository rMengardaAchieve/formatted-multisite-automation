/**
 * @author mhuang
 * @date 02-12-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AuthorsContentPage = require('../../../../pages/dotcom/authors/authors_content_page')

describe('Validate Authors Content Page Style', function () {
    this.retries(2)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9214133
        this.currentTest.testId = 9214133
        this.tags = ['Achieve', 'Style', 'Authors Content1']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Authors Content Page CSS Style', async () => {
        const authorsContentPage = new AuthorsContentPage()
        await authorsContentPage.navigate()
        await authorsContentPage.validateCssStyle()
    })
})