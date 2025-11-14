/**
 * @author drodriguezFDR
 * @date 04-01-2025
*/

const BasePage = require('../dotcom_base_page.js')

class DebtFitQuizPage extends BasePage {
    get pagePath() { return '/debt-fit-quiz' }
    get pageInfo() {
        return {
            title: 'Achieve Debt Quiz' + this.titleSuffix
        }
    }

    get blueTitle() { return $('[data-testid="DEBT FIT"]') }
    get title() { return $('[data-testid*="Your Debt Care"]') }
    get subtitle() { return $('[data-testid*="Know how you"]') }
    get ctaTitle() { return $('[data-testid=skinny-form-cta]') }

    constructor() {
        super()
    }

    async isPageDisplayed() {
        await this.blueTitle.isDisplayed()
        await this.ctaTitle.isDisplayed()
    }

}

module.exports = DebtFitQuizPage