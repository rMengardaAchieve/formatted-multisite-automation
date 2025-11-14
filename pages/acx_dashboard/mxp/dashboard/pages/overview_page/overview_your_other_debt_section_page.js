/**
 * @author drodriguezFDR
 * @date 04-02-2024
*/

const AcxMxpBasePage = require('../../mxp_overview_base_page')

class YourOtherDebtSectionPage extends AcxMxpBasePage {

    // Selectors
    get yourOtherDebtContainer() { return $('[class*=Overview_grid] [class*="CreditOverviewSection_credit-overview"]') }
    get yourOtherDebtTitle() { return $('[class*="CreditOverviewSection_credit-overview"] span[class*=CreditOverviewSection_header]') }

    // Text
    get otherDebtTitleText() { return 'Your other debt' }

    async isDisplayed() {
        await this.yourOtherDebtContainer.waitForExist()
        await this.yourOtherDebtContainer.waitForDisplayed()
        await this.yourOtherDebtTitle.waitForDisplayed()
    }
}

module.exports = YourOtherDebtSectionPage