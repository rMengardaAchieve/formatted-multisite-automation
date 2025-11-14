/**
 * @author mhuang
 * @date 10-06-23
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AchieveResolutionWho = require('../../../../../pages/dotcom/achieve_resolution/who/ar_who_page.js')

describe('Validate Achieve Resolution Who Static Content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6189290
        this.currentTest.testId = 6189290
        this.tags = ['Achieve', 'Achieve Resolution', 'Achieve Resolution - Who', 'content']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Achieve Resolution Who - Text Validation', async () => {
        const achieveResolutionWhoPage = new AchieveResolutionWho()
        await achieveResolutionWhoPage.navigate()
        await achieveResolutionWhoPage.validateStaticContent()
    })
})