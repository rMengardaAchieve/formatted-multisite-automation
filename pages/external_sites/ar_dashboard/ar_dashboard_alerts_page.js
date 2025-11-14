/**
 * @author drodriguezFDR
 * @date 10-11-2023
*/

const utils = require('../../../utils/utils.js')
const AchieveResolutionDashboardBasePage = require('./ar_dashboard_basepage.js')

class AchieveResolutionDashboardAlertsPage extends AchieveResolutionDashboardBasePage{

    get pageUrl() { return `https://achieve.${utils.getEnvFixed()}.ffngcp.com/dashboard/resolution/notifications/alerts` }
    get pageTitleElement() { return $('[data-testid=page-title]') }

    get titleContent() { return 'Notifications' }

    async isDisplayed() {
        await this.pageTitleElement.waitForExist({ timeout: 30000 })
        await this.pageTitleElement.waitForDisplayed()
    }
    
    async verifyNotificationContent(){
        await this.isDisplayed()
        await this.pageTitleElement.validateText(this.titleContent)
    }
}

module.exports = AchieveResolutionDashboardAlertsPage