/**
 * @author drodriguezFDR
 * @date 10-26-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const AccountVerifiedPage = require('../../../../../../pages/acx_auth/main/custom_pages/account_verified_page.js')

describe('Molo - Account verified page', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/6225508
        this.currentTest.testId = 6225508
        this.tags = ['Acx_on_Molo', 'acx_auth_dev', 'acx_auth_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Molo account verified page - content validation', async () => {
        const accountVerifiedPage = new AccountVerifiedPage
        await accountVerifiedPage.navigateAndVerifyPageContentForBothDevices()
        
    })
})