/**
 * @author drodriguezFDR
 * @date 01-13-2023
*/

const BasePage = require('../../acx_auth_base_page.js')
const SharedAuthElementsPage = require('../shared_components/shared_auth_elements.js')
const DashboardProductsPage = require('../../../acx_dashboard/member_dashboard/products/products_page.js')
const AchieveResolutionDashboardPage = require('../../../external_sites/ar_dashboard/ar_dashboard_page.js')

class MfaSmsVerifyIdentity extends BasePage {

    constructor(email) {
        super()
        this.email = email
        this.sharedAuthElements = new SharedAuthElementsPage()
    }
    get pagePath() { return '/mfa-sms-challenge' }

    //Text elements
    get titleElement() { return $('h1') }
    get subtitleElement() { return $('header p') }
    get phoneNumber() { return $('span.ulp-authenticator-selector-text') }
    get errorMessage() { return $('.ulp-input-error-message') }

    //Input elements
    get editPhoneBtn() { return $('span.ulp-authenticator-selector-text + a') }
    get enterCodeInput() { return $('#code') }
    get continueBtn() { return $('//button[@type="submit" and text()="Continue"]') }
    get resendBtn() { return $('button[value="resend-code"]') }
    get getCallBtn() { return $('button[value="switch-to-voice"]') }

    //Content
    get titleTextContent() { return 'Verify your identity' }
    get subtitleTextContent() { return 'We sent a verification code to:' }
    get invalidCodeTextContent() { return 'The code you entered is invalid' }

    //Methods
    async isDisplayed() {
        await this.phoneNumber.waitForExist()
        await this.phoneNumber.waitForDisplayed()
        await this.enterCodeInput.waitForDisplayed()
    }

    async enterSmsCode(smsCode) {
        await this.isDisplayed()
        await this.enterCodeInput.setValue(smsCode)
    }

    async enterSmsCodeAndContinue(smsCode) {
        await this.enterSmsCode(smsCode)
        await this.continueBtn.waitForClickable()
        await this.continueBtn.click()
        return new DashboardProductsPage(this.email)
    }

    async enterSmsCodeAndContinueToArDashboard(smsCode) {
        await this.enterSmsCode(smsCode)
        await this.continueBtn.waitForClickable()
        await this.continueBtn.click()
        return new AchieveResolutionDashboardPage(this.email)
    }

    async validateErrorMessage() {
        await this.errorMessage.waitForExist()
        await this.errorMessage.waitForDisplayed()
        await this.errorMessage.validateText(this.invalidCodeTextContent)
    }
}

module.exports = MfaSmsVerifyIdentity