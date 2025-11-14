/**
 * @author drodriguezFDR
 * @date 10-11-2023
*/

const utils = require('../../../utils/utils.js')
const SignInPage = require('../../acx_auth/main/sign_in/sign_in_page.js')
const HomePage = require('../../dotcom/home/home_page.js')
const AchieveResolutionDashboardBasePage = require('./ar_dashboard_basepage.js')

class AchieveResolutionDashboardPage extends AchieveResolutionDashboardBasePage {

    get pageUrl() { return `https://achieve.${utils.getEnvFixed()}.ffngcp.com/dashboard/resolution/` }
    get pageTitleElement() { return $('section[data-testid=segment-showcase] h1> span') }
    get headerMenu() { return $('#tour-trigger-profile-dropdown') }
    get headerLogout() { return $('//span[contains(.,"Logout")]') }

    get programProgressContent() { return 'Program Progress' }

    async navigateToDashboard() {
        await browser.url(this.pageUrl)
    }

    async navigateToDashboardWithoutActiveSession() {
        await browser.url(this.pageUrl)
        return new SignInPage()
    }

    async doLogout() {
        await this.headerMenu.waitForDisplayed()
        await this.headerMenu.moveTo()
        await this.headerLogout.waitForExist() //Element is on DOM after hover action
        await this.headerLogout.click()
        return new HomePage()
    }

    async verifyUserHasLoggedIn() {
        await this.pageTitleElement.waitForExist({ timeout: 30000 })
        await this.pageTitleElement.waitForDisplayed()
        const titleText = await this.pageTitleElement.getText()
        browser.addStep('Verifying AR dashboard was loaded', titleText == this.programProgressContent)
    }
}

module.exports = AchieveResolutionDashboardPage