/**
 * @author drodriguezFDR
 * @date 10-26-2022
*/

const BasePage = require('../../acx_auth_base_page.js')
const SuccessResetPage = require('./success_reset_password_page.js')

const cssData = require('../../../../data/acx_auth/css_data.js')

class SetPasswordPage extends BasePage {
    constructor(email) {
        super()
        this.email = email
    }
    get pagePath() { return '/reset-password' }
    get pageInfo() {
        return {
            title: `Reset-password ${super.titleStructure}`
        }
    }

    //Locators
    get title() { return $('header > h1') }
    get subtext() { return $('header p') }
    get passwordFieldLabel() { return $('//input[@name="password-reset"]/../label') }
    get passwordField() { return $('input[name="password-reset"]') }
    get confirmPasswordFieldLabel() { return $('//input[@name="re-enter-password"]/../label') } //Required data-testid on https://billsdev.atlassian.net/browse/ACX-1079
    get confirmPasswordField() { return $('input[name="re-enter-password"]') }
    get submitBtn() { return $('//button[@type="submit"]') }
    get minLengthPolicy() { return $('li[data-error-code=password-policy-length-at-least] > span') }

    get showPassBtn() { return ('(//button[@data-action="toggle"])[1]') }
    get showConfirmPassBtn() { return ('(//button[@data-action="toggle"])[2]') }
    get errorMessageElem() { return $('#error-element-re-enter-password') }

    get titleText() { return 'Set a new password' }
    get errorText() { return 'Password has previously been used' }

    //Styling
    get errorCss() { return { color: cssData.colors.errorColorLight } }
    get successCss() { return { color: cssData.colors.successColor } }

    //Content
    get titleContent() { return 'Create your password' }
    get submitBtnContent() { return 'Set password' }

    //Methods
    async isDisplayed() {
        await this.passwordField.waitForExist()
        await this.passwordField.waitForDisplayed()
        this.logger.log('isDisplayed | Set password page loaded')
    }

    async setNewPassword(pass) {
        this.logger.log('setNewPassword | Setting new password: ' + pass)
        await this.fillForm(pass, pass, true)
        return new SuccessResetPage(this.email)
    }

    async fillForm(pass, confirmPass, submit = true) {
        await this.passwordField.waitForExist()
        await this.passwordField.waitForDisplayed()
        await this.passwordField.clearValue()
        await this.confirmPasswordField.clearValue()

        await this.passwordField.setValue(pass)
        await this.confirmPasswordField.setValue(confirmPass)

        if (submit) {
            await this.submitBtn.waitForClickable()
            this.logger.log('fillForm | Clicking on Submit button')
            await (await this.submitBtn).jsClick()
        }
    }

    async validatePasswordField() {
        await this.isDisplayed()
        //Less than 10 chars
        await this.validateInvalidPass('Testp1!df', 'Testp1!df')
        //Less than 3 requirements (Missing special char, Uppercase)
        await this.validateInvalidPass('testpass1', 'testpass1')
        //Less than 3 requirements (Missing special char and Number)
        await this.validateInvalidPass('testPass', 'testPass')
        //Less than 3 requirements (Missing number char and Uppercase)
        await this.validateInvalidPass('testpass!', 'testpass!')
        //Less than 3 requirements (Missing number char and Lowercase)
        await this.validateInvalidPass('TESTPASS!', 'TESTPASS!')
        //Verify with length
        await this.validateValidPassLengthPolicy('Authpass1!', 'Authpass1!')
        //Previous Password
        await this.validateInvalidPass('Testpass1!', 'Testpass1!')
        await this.errorMessageElem.waitForExist()
        await this.errorMessageElem.waitForDisplayed()
        await this.errorMessageElem.validateText(this.errorText)
    }

    async validateInvalidPass(pass, confirmPass) {
        await this.isDisplayed()
        await this.fillForm(pass, confirmPass)
        await browser.addStep('Validating title(Desktop) CSS', await this.getErrorStyle(await this.passwordFieldLabel) == JSON.stringify(this.errorCss))
    }

    async validateValidPassLengthPolicy(pass, confirmPass) {
        await this.fillForm(pass, confirmPass, false)
        this.logger.log(await this.getErrorStyle(await this.minLengthPolicy))
        await browser.addStep('Validating min length policy color (must be green)', await this.getErrorStyle(await this.minLengthPolicy) == JSON.stringify(this.successCss))
    }

    async validatePageContent() {
        await this.isDisplayed()
        await this.title.validateText(this.titleContent)
        await this.submitBtn.validateText(this.submitBtnContent)
    }
}

module.exports = SetPasswordPage

