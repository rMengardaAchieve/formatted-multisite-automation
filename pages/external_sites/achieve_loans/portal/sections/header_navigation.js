/**
 * @author drodriguezFDR
 * @date 12-27-2023
*/

const HomePage = require('../../../../dotcom/home/home_page')

class AchieveLoansHeaderNavigation {

    //Header locators
    get navItem() { return $('[data-testid="header__menu"]') }
    get signOutItem() { return $('//button[contains(.,"Sign Out")]') } //AHL doesn't have specific locators to identify this locator

    //Methods
    async doSignout() {
        await this.navItem.waitForDisplayed()
        await this.navItem.click()
        await this.signOutItem.waitForClickable()
        await this.signOutItem.click()
        return new HomePage()
    }

}

module.exports = AchieveLoansHeaderNavigation