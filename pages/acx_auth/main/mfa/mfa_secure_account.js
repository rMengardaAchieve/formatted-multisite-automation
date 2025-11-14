/**
 * @author drodriguezFDR
 * @date 01-13-2023
*/

const BasePage = require('../../acx_auth_base_page.js')
const MfaCountryCodesPage = require('./mfa_country_codes.js')
const MfaVerifyIdentity = require('./mfa_sms_verify_identity.js')
const SharedAuthElementsPage = require('../shared_components/shared_auth_elements.js')

class SecureAccount extends BasePage {

    constructor(email) {
        super()
        this.email = email
        this.sharedAuthElements = new SharedAuthElementsPage()
    }
    //Text elements
    get titleElement() { return $('h1') }
    get subtitleElement() { return $('header p') }
    get chooseTextElement() { return $('fieldset span') }

    //Input elements
    get countryPickInput() { return $('button[value="pick-country-code"]') }
    get phoneNumberInput() { return $('#phone') }
    get textMessageBtn() { return $('label[for="sms"]') }
    get phoneCallBtn() { return $('label[for="voice"]') }
    get continueBtn() { return $('//button[@type="submit" and text()="Continue"]') }

    //Content
    get titleTextContent() { return 'Secure your account' }
    get subtitleTextContent() { return 'Provide your phone number to receive verification code via text or phone call.' }
    get chooseTextContent() { return 'Choose text message or phone call.' }
    get smsTextContent() { return 'Text message' }
    get phoneTextContent() { return 'Voice call' }

    //Methods
    async isDisplayed() {
        await this.chooseTextElement.waitForExist()
        await this.chooseTextElement.waitForDisplayed()
        await this.phoneNumberInput.waitForDisplayed()
    }

    async verifySecureYourAccountContent() {
        await this.isDisplayed()
        await this.titleElement.validateText(this.titleTextContent)
        await this.subtitleElement.validateText(this.subtitleTextContent)
        await this.chooseTextElement.validateText(this.chooseTextContent)
        await this.textMessageBtn.validateText(this.smsTextContent)
        await this.phoneCallBtn.validateText(this.phoneTextContent)
    }

    async verifyBackToSignIn() {
        await this.sharedAuthElements.verifyBackToAchieveLink()
    }

    async goToChangeCountryCode() {
        await this.countryPickInput.click()
        return new MfaCountryCodesPage()
    }

    async fillPhoneNumber(phoneNumber){
        await this.isDisplayed()
        await this.phoneNumberInput.setValue(phoneNumber)
        await this.continueBtn.waitForClickable()
    }

    async enterPhoneNumberAndContinue(phoneNumber){
        await this.isDisplayed()
        await this.fillPhoneNumber(phoneNumber)
        await this.continueBtn.click()
        return new MfaVerifyIdentity()
    }
}

module.exports = SecureAccount