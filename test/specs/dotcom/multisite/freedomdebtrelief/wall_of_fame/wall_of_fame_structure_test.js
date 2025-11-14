/**
 * @author drodriguez
 * @date 10-28-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const WallOfFamePage = require('../../../../../../pages/dotcom/multisite/freedom_debt_relief/wall_of_fame/wall_of_fame_page.js')

describe('Wall of fame page validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/19989829
        this.currentTest.testId = 19989829
        this.tags = ['FDR', 'wall_of_fame', 'structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Wall of Fame page - Structure Validation', async () => {
        const wallOfFamePage = new WallOfFamePage()
        await wallOfFamePage.navigate()
        await wallOfFamePage.pageIsDisplayed()
        await wallOfFamePage.validatePageStructure()
    })
})