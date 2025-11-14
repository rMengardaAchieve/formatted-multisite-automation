/**
 * @author drodriguezFDR
 * @date 05-26-2025
 * */

const BasePage = require('@ffn/automation-core/pages/base_page.js')
const { BRAND_FDR } = require('../../../data/constants/brand')

class LXEstimatedDebtPage extends BasePage {

    getPageRoute() { return '/debt-relief' }

    getUrlByBrand() {
        if (this.brand == BRAND_FDR) {
            return 'https://apply.freedomdebtrelief.com'
        } else {
            return `https://www.achieve.com${this.getPageRoute()}/apply`
        }
    }

    get pageUrl() { return `${this.getUrlByBrand()}/${this.campaign}/estimated-debt` }
    get pageStepHeading() { return $('[data-testid=step-heading], [testid=step-heading]') }

    get titleContent() { return 'Choose your debt amount' }

    constructor({ campaign = null, brand = BRAND_FDR }) {
        super()
        if (campaign != null) {
            this.campaign = campaign // example: taboola
        } else {
            this.campaign = 'home'
        }
        this.brand = brand
    }

    getPageUrl() {
        return this.pageUrl
    }

    async isPageDisplayed() {
        await browser.waitForUrl(this.pageUrl)
        await this.pageStepHeading.waitForDisplayed()
    }

}

module.exports = LXEstimatedDebtPage