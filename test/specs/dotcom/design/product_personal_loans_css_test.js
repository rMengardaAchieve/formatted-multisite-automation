/**
 * @author drodriguezFDR
 * @date 07-20-2022
*/

const PersonalLoansPage = require('../../../../pages/dotcom/products/personal_loans/personal_loans_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Validate Personal Loans style', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2311969
        this.currentTest.testId = 2311969
        this.tags = ['Achieve','Style']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Validate Personal Loans CSS style', async () => {
        const personalLoansPage = new PersonalLoansPage()
        await personalLoansPage.navigate()
        await personalLoansPage.validateCssStyle()
    })
})