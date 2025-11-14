/**
 * @author drodriguezFDR
 * @date 10-18-2023
*/

const AcxAuthBasePage = require('../../acx_auth_base_page.js')
const SignInPage = require('../sign_in/sign_in_page.js')
const CheckEmailPage = require('./check_email_page.js')
const ConfirmResetPasswordPage = require('./confirm_reset_password_page.js')

class CreatePasswordPage extends AcxAuthBasePage {
    get pagePath() { return '/signin/create-password' }
    get pageInfo() {
        return {
            title: `Set-password ${super.titleStructure}`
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
        await browser.waitForUrl(this.pagePath)
        await this.title.waitForDisplayed()
    }

    async isErrorDisplayed() {
        await this.somethingWentWrongModal.isDisplayed()
    }

    async verifyUnauthorizedErrorModal() {
        await this.somethingWentWrongModal.isDisplayed()
        await this.somethingWentWrongModal.verifyContent()
    }

    async verifyBackToSignin() {
        await this.isErrorDisplayed()
        await this.somethingWentWrongModal.goToSignIn()
        return new SignInPage()
    }

    async verifyContent() {
        await this.isDisplayed()
        await this.title.validateText(this.successTitleContent)
        await this.content.validateText(this.successSubtitleContent)
    }

    async verifyCheckYourEmailStep() {
        await this.verifyContent()
        return new ConfirmResetPasswordPage(this.email)
    }

    async verifyCheckYourEmailStepFromSetupPassword() {
        await this.verifyContent()
        return new CheckEmailPage(this.email)
    }

}

module.exports = CreatePasswordPage

