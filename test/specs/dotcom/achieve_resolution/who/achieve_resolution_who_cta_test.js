/**
 * @author mhuang
 * @date 11-27-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AchieveResolutionWho = require('../../../../../pages/dotcom/achieve_resolution/who/ar_who_page.js')

describe('Validate Achieve Resolution Who - CTA Test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6554559
        this.currentTest.testId = 6554559
        this.tags = ['Achieve', 'Achieve Resolution', 'Achieve Resolution - Who', 'CTA']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Achieve Resolution Who  - CTA Validation', async () => {
        const achieveResolutionWho = new AchieveResolutionWho()
        await achieveResolutionWho.navigate()
        await achieveResolutionWho.validateCTA()
    })
})