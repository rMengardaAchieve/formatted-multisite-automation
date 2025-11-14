/**
 * @author drodriguezFDR
 * @date 10-21-2022
*/

const HomePage = require('../../../../pages/dotcom/home/home_page.js')

describe('Validate Blacklist words in footer', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3147985
        this.currentTest.testId = 3147985
        this.tags = ['blacklist', 'seo']
    })

    it('Verify footer does not contains blacklist words', async () => {
        const homepage = new HomePage()
        await homepage.navigate()
        await homepage.validateBlackListWords()
    })
})