/**
 * @author drodriguezFDR
 * @date 10-25-2023
*/
const BasePage = require('../../acx_auth_base_page.js')

class AccountVerifiedPage extends BasePage {

    get pagePath() { return super.pagePath + '/verified' }
    getVerifyPath(device) { return this.pagePath + `?application_name=Achieve%20MoLO%20${device}&message=This%20URL%20can%20be%20used%20only%20once&success=false` }

    constructor() {
        super()
    }

    //Locators
    get title() { return $('h1') }
    get subtitle() { return $('[data-testid="text-container"] > span') }

    //Site content
    get titleContent() { return 'Your email address was successfully verified.' }
    get subtitleContent() { return 'Please return to Achieve MoLO app to continue.' }
    get devices() {
        return {
            android: 'Android',
            ios: 'Ios'
        }
    }

    //Methods
    async isDisplayed() {
        await this.title.waitForExist()
        await this.title.waitForDisplayed()
    }

    async navigateAndVerifyContentForDesktop(device = this.device.android) {
        await browser.url(this.baseUrl + this.getVerifyPath(device))
        await this.isDisplayed()
        await this.title.validateText(this.titleContent)
        await this.subtitle.validateText(this.subtitleContent)
    }

    async navigateAndVerifyPageContentForBothDevices() {
        await this.navigateAndVerifyContentForDesktop(this.devices.android)
        await this.navigateAndVerifyContentForDesktop(this.devices.ios)
    }

}

module.exports = AccountVerifiedPage