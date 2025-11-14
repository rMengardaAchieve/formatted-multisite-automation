/**
 * @author drodriguezFDR
 * @date 12-07-2022
*/

class WelcomeSectionPage {

    get welcomeTitle() { return $('//div[contains(@class,"WelcomeBanner_welcome-banner") or contains(@class,"Welcome_welcome-banner")]//span') } //To require data-testid

    get newAchieveUserWelcomeText() { return 'Welcome!' }
    getAchieveUserWelcomeText(username) { return `Welcome back, ${username.charAt(0).toUpperCase() + (username.slice(1)).toLowerCase()}` }

    //Methods
    async isDisplayed() {
        await this.welcomeTitle.waitForExist({ timeout: 70000 })
        await this.welcomeTitle.waitForDisplayed()
    }

    async isNotDisplayed() {
        await this.welcomeTitle.waitForDisplayed({ reverse: true })
    }

    async validateNewAchieveUserContent() {
        await this.isDisplayed()
        await this.welcomeTitle.validateText(this.newAchieveUserWelcomeText)
    }

    async validateAchiveUserContent(firstname) {
        await this.isDisplayed()
        await this.welcomeTitle.validateText(this.getAchieveUserWelcomeText(firstname))
    }

}

module.exports = WelcomeSectionPage