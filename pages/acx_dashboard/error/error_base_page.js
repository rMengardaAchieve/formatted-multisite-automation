/**
 * @author drodriguezFDR
 * @date 10-25-2023
*/
const AcxDashboardBasePage = require('../acx_dashboard_base_page.js')

class ErrorTemplatePage extends AcxDashboardBasePage {

    constructor() {
        super()
    }

    get pagePath() { return super.siteInfo.appRootPath + '/404' }

    //Locators
    get title() { return $('[data-testid="500-error-title-text"]') }
    get subtitle() { return $('[data-testid="500-error-subtitle-text"]') }
    get returnBtn() { return $('[data-testid*="error-return-home-button"]') }

    //Content
    get titleContent() { return '404 - Page Not Found' }
    get subtitleContent() { return 'An unexpected error occurred' }
    get btnContent() { return 'Back to member dashboard' }

    //Methods
    async isDisplayed() {
        await this.title.waitForExist()
        await this.title.waitForDisplayed()
        await this.subtitle.waitForDisplayed()
        await this.returnBtn.waitForDisplayed()
    }

    async verifyContent() {
        await this.isDisplayed()
        await this.title.validateText(this.titleContent)
        await this.subtitle.validateText(this.subtitleContent)
        await this.returnBtn.validateText(this.btnContent)
        await super.verifyDashboardComponentsAreNotVisible()
    }

    async doBackToMemberDashboard() {
        await this.isDisplayed()
        await this.returnBtn.click()
        //This method will not return any POM because the Page Object was already instanced in the spec
    }

}

module.exports = ErrorTemplatePage