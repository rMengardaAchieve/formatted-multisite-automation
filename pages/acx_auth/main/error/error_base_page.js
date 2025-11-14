/**
 * @author drodriguezFDR
 * @date 08-11-2023
*/
const AchievePublicHomePage = require('../../../dotcom/home/home_page.js')
const AcxAuthBasePage = require('../../acx_auth_base_page.js')

class ErrorTemplatePage extends AcxAuthBasePage {

    constructor() {
        super()
    }
    
    get pagePath() { return '/signin/404' }
    //Locators
    get title() { return $('[data-testid="error-title-text"]') }
    get subtitle() { return $('[data-testid="error-subtitle-text"]') }
    get returnBtn() { return $('[data-testid="error-return-home-button"]') }

    //Content
    get titleContent() { return '404 - Page Not Found' }
    get subtitleContent() { return 'An unexpected error occurred' }
    get btnContent() { return 'Take me back to Achieve.com' }

    //Methods
    async isDisplayed() {
        await this.title.waitForExist()
        await this.title.waitForDisplayed()
        await this.subtitle.waitForDisplayed()
        await this.returnBtn.waitForDisplayed()
    }

    async verifyContent(){
        await this.isDisplayed()
        await this.title.validateText(this.titleContent)
        await this.subtitle.validateText(this.subtitleContent)
        await this.returnBtn.validateText(this.btnContent)
    }

    async doBackToAchieve(){
        await this.isDisplayed()
        await this.returnBtn.click()
        return new AchievePublicHomePage
    }

}

module.exports = ErrorTemplatePage