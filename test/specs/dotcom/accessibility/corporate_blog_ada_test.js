/**
 * @author mhuang
 * @date 12-21-2023
*/

const CorporateBlogPage = require('../../../../pages/dotcom/corporate_blog/corporate_blog_page.js')

describe('Validate ADA in Corporate Blog', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8280046
        this.currentTest.testId = 8280046
        this.tags = ['achieve','ada','accessibility']
    })

    it('Corporate Blog - Accessibility Test', async () => {
        const corporateBlogPage = new CorporateBlogPage()
        await corporateBlogPage.navigate()
        await corporateBlogPage.runAccessibilityTest('corporate_blog')
    })
})