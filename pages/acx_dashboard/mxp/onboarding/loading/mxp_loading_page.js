/**
 * @author mhuang
 * @date 03-18-2024
*/

const AchieveMxpBasePage = require('../../acx_mxp_base_page')
const MXPDashboardPage = require('../../dashboard/pages/overview_page/mxp_overview_page')
const MXPConfirmProfilePage = require('../confirm_profile/mxp_confirm_profile_page')

class MXPLoadingPage extends AchieveMxpBasePage {
    get pagePath() { return `${super.pagePath}/onboarding/loading` }
    get pageInfo() {
        return {
            title: 'MXP' + this.titleSuffix
        }
    }

    constructor() {
        super()
    }

    // Selectors
    get spinWheelLoadingContainer() { return $('[class*="LoadingSpinwheel_loading-container"]') }
    get spinWheelText() { return $('[class*="LoadingSpinwheel_loading-container"] > :nth-child(2)') }

    // Text
    get spinWheelCopy() { return 'Sit tight, we\'re getting your info to help us create your offer.' }

    async isDisplayed() {
        this.logger.log('Validating MXP Loading Page is displayed')
        await this.spinWheelLoadingContainer.waitForDisplayed({ timeout: 30000 })
        await browser.waitForUrl(this.pagePath)
    }

    async returnConfirmProfilePage() {
        return new MXPConfirmProfilePage()
    }

    async returnMXPDashboardPage() {
        return new MXPDashboardPage()
    }
}

module.exports = MXPLoadingPage