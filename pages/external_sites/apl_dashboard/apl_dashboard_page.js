/**
 * @author drodriguezFDR
 * @date 03-29-2023
*/

const utils = require('../../../utils/utils.js')
const SignInPage = require('../../acx_auth/main/sign_in/sign_in_page.js')
const HomePage = require('../../dotcom/home_v2/home_v2_page.js')

class AchievePersonalLoanPage {

    get pageUrl() { return `https://achieve.${utils.getEnvFixed()}.ffngcp.com/dashboard/personal-loans/` }
    get pageHeader() { return $('[data-testid="Header"]') }
    get pageTitleElement() { return $('//div[@id="root"]//h3[1]') }
    get headerMobileToggle() { return $('[data-testid="MenuIconContainer"]') }
    get returnToMember() { return $('//*[contains(text(),"Return to Member Dashboard") or contains(text(),"Select your loan account")]') }
    get glanceContainer() { return $('[data-testid="LoanGlanceCoach"]') }
    get glanceDismiss() { return $('[data-testid="PaymentPastDueDismiss"]') }

    get welcomeContent() { return 'Welcome back' }
    get selectLoanContent() { return 'Select your loan account' }
    get aplHeaderDesktop() { return 'Personal Loans' }
    get aplHeaderMobile() { return 'Loan Overview' }

    get desktopSignOut() { return $('//div[@data-testid="NavigationMenuItem-desktop"]/*[contains(.,"Sign Out")]') }

    async navigateToDashboard() {
        await browser.url(this.pageUrl)
    }

    async navigateToDashboardWithoutActiveSession() {
        await browser.url(this.pageUrl)
        return new SignInPage()
    }

    async doSignout() {
        await this.verifyUserHasLoggedIn()
        await this.closeGlanceIfVisible()
        await this.desktopSignOut.waitForClickable()
        await this.desktopSignOut.click()
        return new HomePage()
    }

    async closeGlanceIfVisible() {
        if (await this.glanceContainer.isDisplayed()) {
            await this.glanceDismiss.click()
        }
    }

    async verifyUserHasLoggedIn() {
        await this.pageHeader.waitForExist({ timeout: 30000 })
        await this.pageHeader.waitForDisplayed()
        const titleText = await this.pageHeader.getText()
        browser.addStep('Verifying APL dashboard was loaded', titleText == this.aplHeaderDesktop || titleText == this.aplHeaderMobile)

    }
}

module.exports = AchievePersonalLoanPage