/**
 * @author drodriguezFDR
 * @date 06-02-2025
 * */

const logger = require('@ffn/automation-core/utils/wdio/logger')
const UsResidentsDebtRelief = require('../../../../../../../../pages/dotcom/advertorial/achieve/articles/us_residents_debt_relief.js')

describe('Landing Page - Achieve', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/17264396
        this.currentTest.testId = 17264396
        this.tags = ['dotcom_advertorial', 'advertorial_achieve']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Achieve US Resident DR - Navigation verification', async () => {
        const usResidentsDebtReliefPage = new UsResidentsDebtRelief()
        await usResidentsDebtReliefPage.navigateWithoutExperiments()
        await usResidentsDebtReliefPage.isPageDisplayed()
        await usResidentsDebtReliefPage.headerComponent.verifyHeaderLinks()
        await usResidentsDebtReliefPage.isPageDisplayed()
        await usResidentsDebtReliefPage.footerComponent.verifyFooterLinks()

    })
})