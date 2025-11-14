/**
 * @author drodriguezFDR
 * @date 10-26-2022
*/

const AcxAuthBasePage = require('../../acx_auth_base_page.js')
const ConfirmResetPasswordPage = require('./confirm_reset_password_page.js')

class CheckEmailPage extends AcxAuthBasePage {
    get pagePath() { return '/signin/check-email' }
    get pageInfo() {
        return {
            title: `Create Password ${super.titleStructure}`
        }
    }

    constructor(email) {
        super()
        this.email = email
    }

    //Locators
    get title() { return $('[class*="CreatePasswordEmailSentAchieve"] h1') }
    get content() { return $('[class*="CreatePasswordEmailSentAchieve"] p') }

    //Success validation and email sent
    get successTitleContent() { return 'Check your email' }
    get successSubtitleContent() { return 'We sent you an email that contains a link to create your password.' }

    //Methods
    async navigateWithoutRequiredParameters() {
        await this.navigate()
    }

    async isDisplayed() {
        await this.title.waitForExist()
        await this.title.waitForDisplayed()
        await browser.waitUntil(async () => {
            return (await browser.getUrl()).includes(this.pagePath)
        })
    }

    async isErrorDisplayed() {
        await this.somethingWentWrongModal.isDisplayed()
    }

    async verifyCheckYourEmailStep() {
        await this.isDisplayed()
        await browser.waitUntil(async () => {
            return (await this.title.getText() == this.successTitleContent)
        })
        await this.title.validateText(this.successTitleContent)
        await this.content.validateText(this.successSubtitleContent)
        return new ConfirmResetPasswordPage(this.email)
    }

}

module.exports = CheckEmailPage

