/**
 * @author drodriguezFDR
 * @date 08-23-2022
*/

const HomePage = require('../../../../pages/dotcom/home/home_page')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Homepage - Madlib search', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2646534
        this.currentTest.testId = 2646534
        this.tags = ['Achieve', 'madlib']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Homepage - Madlib search test', async () => {
        const homePage = new HomePage()
        await homePage.navigate()

        //Verifying reset functionality
        await homePage.madLibSection.verifyMadlibContent()

        //Verifying reset functionality
        await homePage.madLibSection.verifyResetForm()

        //Verifying Recommendation behavior
        await homePage.madLibSection.verifyRecommendations()

        //Verifying Redirections
        await homePage.madLibSection.verifyRedirections()

    })
})