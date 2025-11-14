/**
 * @author drodriguezFDR
 * @date 10-26-2022
*/

const BasePage = require('../../acx_auth_base_page.js')
const ConfirmResetPage = require('./confirm_reset_password_page.js')
const SharedAuthElements = require('../shared_components/shared_auth_elements.js')

class ResetPasswordPage extends BasePage {
    get pagePath() { return '/reset-password' }
    get pageInfo() {
        return {
            title: `Reset-password ${super.titleStructure}`
        }
    }

    constructor(email) {
        super()
        this.email = email
        this.sharedAuthElements = new SharedAuthElements()
    }

    //Locators
    get title() { return $('h1') }
    get subtitle() { return $('header > div > p') }
    get emailInput() { return $('#email') }
    get continueBtn() { return $('button[type="submit"]') }
    get cancelBtn() { return $(`//*[text()="${this.cancelContent}"]`) } //Auth0 is changing their hosted page every day. We are going to get failure locators by text until get a stable version

    //Content
    get titleContent() { return 'Forgot your password?' }
    get subtitleContent() { return 'Please enter your email and we\'ll send instructions to create your new password.' }
    get cancelContent() { return 'Cancel' }

    //Methods
    async isDisplayed() {
        await this.title.waitForExist()
        await this.subtitle.waitForExist()
        await this.subtitle.waitForDisplayed()
        this.logger.log('isDisplayed | Reset password page loaded')
    }

    async confirmResetPasswordEmail() {
        this.logger.log('confirmResetPasswordEmail | Clicking on continue button')
        await this.continueBtn.waitForClickable()
        await this.continueBtn.click()
        return new ConfirmResetPage(this.email)
    }

    async verifyCancelBtn() {
        await this.cancelBtn.waitForDisplayed()
        //await this.cancelBtn.waitForDisplayed({ reverse: true }) //Reverted change. 
        this.logger.log('verifyCancelBtn | Clicking on Cancel button')
        await this.cancelBtn.click()
    }

    async verifyPageContent() {
        await this.title.validateText(this.titleContent)
        await this.subtitle.validateText(this.subtitleContent)
        await this.emailInput.validateAttribute('value', this.email)
        await this.sharedAuthElements.validateFooter(false)
    }

    async changeEmailAndContinue(newEmail) {
        await this.emailInput.clearValue()
        await this.emailInput.setValue(newEmail)
        await this.continueBtn.waitForEnabled()
        await this.continueBtn.waitForClickable()
        await this.continueBtn.click()
        return new ConfirmResetPage(newEmail)
    }

}

module.exports = ResetPasswordPage

