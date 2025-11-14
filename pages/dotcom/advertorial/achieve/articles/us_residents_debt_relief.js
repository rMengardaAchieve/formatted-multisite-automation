/**
 * @author drodriguezFDR
 * @date 06-02-2025
 * */

const AchieveAdvertorialBasePage = require('../achieve_advertorial_base_page.js')

class AchieveAdvertorialUsResidentsDebtReliefPage extends AchieveAdvertorialBasePage {

    get pagePath() { return super.pagePath + '/us-residents-debt-relief' }
    get title() { return $('[data-testid=post-render-title]') }

    constructor() {
        super()
    }

    //METHODS
    async isPageDisplayed() {
        await browser.waitForUrl(this.pagePath)
        await this.title.waitForDisplayed()
    }

}

module.exports = AchieveAdvertorialUsResidentsDebtReliefPage