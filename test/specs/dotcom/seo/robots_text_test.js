/**
 * @author mhuang
 * @date 10-13-2022
*/

const RobotsTxtPage = require('../../../../pages/dotcom/seo/robots_txt_page.js')

describe('Validate Robots.txt Page Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2059785
        this.currentTest.testId = 2059785
        this.tags = ['robots', 'seo']
    })

    it('Robots.txt - Text Content validation', async () => {
        const robotsTxtPage = new RobotsTxtPage()
        await robotsTxtPage.navigate()
        await robotsTxtPage.validateContent()
    })
})