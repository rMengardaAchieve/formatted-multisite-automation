/**
 * @author drodriguezFDR
 * @date 06-02-2025
 * */

const FFNLandingBasePage = require('../ffn_landing_base_page.js')

class FFNLandingDebtConsolidationPage extends FFNLandingBasePage {

    get pagePath() { return super.pagePath + '/debt-consolidation' }
    get sliderTitle() { return $('[data-testid=slider-title]') }

    constructor() {
        super()
    }

    //METHODS
    async isPageDisplayed() {
        await browser.waitForUrl(this.pagePath)
        await this.sliderTitle.waitForDisplayed()
    }

}

module.exports = FFNLandingDebtConsolidationPage