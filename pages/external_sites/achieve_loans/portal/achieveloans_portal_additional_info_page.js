/**
 * @author drodriguezFDR
 * @date 09-26-2022
*/
const AchievePortalBasePage = require('./achieveloans_portal_basepage.js')

class AHLPortalAdditionalInfoPage extends AchievePortalBasePage {

    get pagePath() { return '/portal/express/additional-info' }
    get headerH1Title() { return $('//h1') }

    get headerTitle() { return 'Achieve Loans' }

    async verifyUserHasLoggedIn() {
        //NOTE: AHL requires VPN connection to get a full view
        await browser.waitForUrl(this.pagePath, 50000)
        await this.headerH1Title.waitForExist({ timeout: 40000 })
        await this.headerH1Title.waitForDisplayed()
        await this.headerH1Title.validateText(this.headerTitle)
    }

}

module.exports = AHLPortalAdditionalInfoPage