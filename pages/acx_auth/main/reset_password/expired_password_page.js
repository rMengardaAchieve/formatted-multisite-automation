/**
 * @author drodriguezFDR
 * @date 01-20-2023
*/

const BasePage = require('../../acx_auth_base_page.js')

class ExpiredPasswordPage extends BasePage {
    get pagePath() { return '/reset-password' }

    //Locators
    get title() { return $('section > h1') }
    get subtitle() { return $('section p') }
    get backCTA() { return $('section > div a') }

    get showPassBtn() { return ('(//button[@data-action="toggle"])[1]') }
    get showConfirmPassBtn() { return ('(//button[@data-action="toggle"])[2]') }
    get errorMessageElem() { return $('#error-element-re-enter-password') }

    get titleText() { return 'Invalid Link' }
    get subtitleText() { return 'This link has already been used. To reset your password, return to the login page and select "Forgot Your Password" to send a new email.' }
    get buttonContent() { return { text: 'Back to Sign in page', partialUrl: `${this.baseUrl}/signin` } }

    //Methods
    async isDisplayed() {
        await this.title.waitForExist()
        await this.title.waitForDisplayed()
        await this.backCTA.waitForDisplayed()
    }

    async validateContent() {
        await this.isDisplayed()
        await this.title.validateText(this.titleText)
        await this.subtitle.validateText(this.subtitleText)
        await this.backCTA.validateText(this.buttonContent.text)
        await browser.addStep('Verifying Back CTA contains the sign in page', (await (await this.backCTA).getAttribute('href')).includes(this.buttonContent.partialUrl))
    }

}

module.exports = ExpiredPasswordPage

