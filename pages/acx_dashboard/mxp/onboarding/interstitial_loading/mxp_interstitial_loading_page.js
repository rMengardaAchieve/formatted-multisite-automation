/**
 * @author drodriguezFDR
 * @date 05-23-2024
*/

const AchieveMxpBasePage = require('../../acx_mxp_base_page')
const MXPOverviewPage = require('../../dashboard/pages/overview_page/mxp_overview_page')
class MXPInterstitialLoadingPage extends AchieveMxpBasePage {
    get pagePath() { return `${super.pagePath}/overview` }
    get pageInfo() {
        return {
            title: 'Dashboard Overview' + this.titleSuffix
        }
    }

    // Selectors
    get interestitialLoadingContainer() { return $('[class*="bullet-rows-container"]') }
    get interestitialText() { return $('[class*="Loaders_grid-item-bullet"] span') }

    // Text
    get firstSpinWheelCopy() { return 'We\'re with you every step of the way' }
    get secondSpinWheelCopy() { return 'See your debts in one place' }

    async isDisplayed() {
        this.logger.log('Validating MXP Loading Page is displayed')
        await this.interestitialLoadingContainer.waitForDisplayed({ timeout: 30000 })
        await browser.waitForUrl(this.pagePath)
    }

    async isNotDisplayed() {
        this.logger.log('Validating MXP Loading Page is not displayed')
        await browser.waitForUrl(this.pagePath)
        await browser.addStep('Verifying Interstitial Loading is not displayed', await this.interestitialLoadingContainer.isDisplayed() == false)
    }

    async validateContent() {
        await this.isDisplayed()
        await this.interestitialText.waitForDisplayed()
        await this.interestitialText.validateText(this.firstSpinWheelCopy)
    }

    async returnMXPDashboardPage() {
        return new MXPOverviewPage()
    }

}

module.exports = MXPInterstitialLoadingPage