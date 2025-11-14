/**
 * @author mhuang
 * @date 10-31-23
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AchieveResolutionWho = require('../../../../../pages/dotcom/achieve_resolution/who/ar_who_page.js')

describe('Achieve Resolution Who - Structure Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6288946
        this.currentTest.testId = 6288946
        this.tags = ['Achieve', 'Achieve Resolution', 'Achieve Resolution - Who', 'Structure1']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Achieve Resolution Who - Structure Validation', async () => {
        const achieveResolutionWhoPage = new AchieveResolutionWho()
        await achieveResolutionWhoPage.navigate()
        await achieveResolutionWhoPage.validatePageStructure()
    })
})