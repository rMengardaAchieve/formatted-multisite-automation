/**
 * @author mhuang
 * @date 12-21-2023
*/

const ArticlesPage = require('../../../../pages/dotcom/articles/articles_page.js')

describe('Validate ADA in Articles Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8280047
        this.currentTest.testId = 8280047
        this.tags = ['achieve','ada','accessibility']
    })

    it('Articles Page - Accessibility Test', async () => {
        const articlesPage = new ArticlesPage()
        await articlesPage.navigate()
        await articlesPage.runAccessibilityTest('articles_page')
    })
})