/**
 * @author drodriguezFDR
 * @date 04-01-2025
*/

const BasePage = require('../dotcom_base_page.js')

class InfoFactsAboutAchievePage extends BasePage {

    get pagePath() { return '/info-facts-about-achieve' }
    get pageInfo() {
        return {
            title: 'Facts and information about Achieve Loans and Debt Resolution' + this.titleSuffix
        }
    }

    get title() { return $('[data-testid*="Achieve Facts"]') }

    constructor() {
        super()
    }

    async isPageDisplayed() {
        await this.title.isDisplayed()
    }

}

module.exports = InfoFactsAboutAchievePage