/**
 * @author mhuang
 * @date 08/09/23
*/

const DTIPage = require('../../../../../pages/dotcom/tools/dti/dti_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('DTI Page - Structure test', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5432020
        this.currentTest.testId = 5432020
        this.tags = ['DTI', 'structure']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('DTI - Structure Test', async () => {
        const dtiPage = new DTIPage()

        await dtiPage.navigate()
        await dtiPage.isPageDisplayed()
        await dtiPage.validatePageStructure(false)
    })
})