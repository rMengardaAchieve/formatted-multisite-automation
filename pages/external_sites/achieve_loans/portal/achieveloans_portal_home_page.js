/**
 * @author drodriguezFDR
 * @date 08-23-2023
*/
const AchievePortalBasePage = require('./achieveloans_portal_basepage.js')

class AHLPortalHomePage extends AchievePortalBasePage {

    get pagePath() { return '/portal' }
    get headerH1Title() { return $('//h1') }

    get headerTitle() { return 'Achieve Loans' }

    async isDisplayed() {
        await browser.waitForUrl(this.basePortalUrl + this.pagePath)
    }

    async verifyUserHasLoggedIn() {
        //NOTE: AHL requires VPN connection to get a full view
        await this.isDisplayed()
        await this.headerH1Title.waitForExist({ timeout: 40000 })
        await this.headerH1Title.waitForDisplayed()
        await this.headerH1Title.validateText(this.headerTitle)
    }

}

module.exports = AHLPortalHomePage