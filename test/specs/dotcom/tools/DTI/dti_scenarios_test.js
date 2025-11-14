/**
 * @author mhuang
 * @date 08/09/23
*/

const DTIPage = require('../../../../../pages/dotcom/tools/dti/dti_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('DTI Page - Scenarios Test', function () {
    this.retries(0)

    beforeEach(async function () {
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-5638'
        // https://ffn.testrail.io/index.php?/cases/view/5432022
        this.currentTest.testId = 5432022
        this.tags = ['DTI', 'Scenarios1']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('DTI Page - Scenarios Test', async () => {
        const dtiPage = new DTIPage()

        await dtiPage.navigate()
        await dtiPage.validateDTIScenarios()
    })
})