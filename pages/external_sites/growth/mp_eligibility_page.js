/**
 * @author drodriguezFDR
 * @date 06-02-2025
*/
const logger = require('@ffn/automation-core/utils/wdio/logger.js')
const AchieveBasePage = require('../../achieve_base_page.js')

class MpEligibilityPage extends AchieveBasePage {

    get pagePath() { return '/eligibility' }
    get loanAmountSlider() { return $('[data-testid=loan-amount-slider]') }
    get loanPurposeContainer() { return $('//div[contains(@class,"loan_purpose")]') }
    get loanPurposeDropdown() { return $('div[role="combobox"][aria-label="loan_purpose"]') }

    async isPageDisplayed() {
        logger.log('MP Eligibility page | Verifying page is displayed')
        await browser.waitForUrl(this.pagePath)
        await this.loanAmountSlider.waitForDisplayed()
    }

}

module.exports = MpEligibilityPage