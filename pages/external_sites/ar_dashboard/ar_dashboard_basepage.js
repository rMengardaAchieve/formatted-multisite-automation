/**
 * @author drodriguezFDR
 * @date 10-11-2023
*/

const utils = require('../../../utils/utils.js')
const DashboardHomePage = require('../../acx_dashboard/homepage/dashboard_home_page.js')

class AchieveResolutionDashboardBasePage {

    get pageUrl() { return `https://achieve.${utils.getEnvFixed()}.ffngcp.com/dashboard/resolution/` }
    get pageTitleElement() { return $('section[data-testid=segment-showcase] h1> span') }
    get dropdownMenu() { return $('#tour-trigger-profile-dropdown') }
    get returnToMemberLink() { return $('[data-testid=returnToMemberDashboardLink]') }

    async navigateToDashboard() {
        await browser.url(this.pageUrl)
    }

    async goBackToMemberDashboard(needToReturnDashboardInstance = false) {
        await this.dropdownMenu.waitForExist()
        await this.dropdownMenu.waitForDisplayed()
        await this.dropdownMenu.moveTo()
        await this.returnToMemberLink.waitForClickable()
        await this.returnToMemberLink.click()
        if (needToReturnDashboardInstance) {
            return new DashboardHomePage
        }
    }

}

module.exports = AchieveResolutionDashboardBasePage