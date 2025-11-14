/**
 * @author mhuang
 * @date 03-20-2024
*/

const AchieveMxpBasePage = require('../../acx_mxp_base_page')
const { getVerificationCodeFromSMS } = require('../../../../../utils/apis/hub/sms_api')
const MXPCantVerifyAtThisTimePage = require('../shared_pages/mxp_cant_verify_at_this_time_page')
const MXPConfirmProfilePage = require('../confirm_profile/mxp_confirm_profile_page')
const MXPAdditionalInfoPage = require('../kba/mxp_additional_info_page')

class MXPVerifyProfile extends AchieveMxpBasePage {
    get pageInfo() {
        return {
            title: this.mxpOnboardingTitle + this.titleSuffix
        }
    }

    get pagePath() {
        return `${super.pagePath}/onboarding/verify-profile`
    }

    constructor(email, phone) {
        super()
        this.email = email
        this.phone = phone
    }

    //Locators
    get verifyOTPContainer() { return $('div > [class*="VerifyOTP_grid-item"]') }
    get title() { return $('[data-testid=header]') }
    get copyOne() { return $('[data-testid=header-copy]') }
    get maskedPhone() { return $('[data-testid=masked-phone]') }
    get reasonCopy() { return $('[data-testid=reason-copy') }
    get otpError() { return $('[class*="VerifyOTP_otp-error-message"]') }
    get otpInputs() { return $$('[class*="VerifyOTP_form-otp"] input') }
    get continueButton() { return $('form button') }

    get resendCopy() { return $('[data-testid=resend-copy-container]') }
    get resendCodeButton() { return $('[data-testid=resend-copy-container] > span:nth-child(2)') }

    get wrongCode() { return '000000' }
    get invalidCode() { return 'zzzzzz' }
    get badOtpCodeError() { return 'This is an incorrect code. Please try again.' }
    get expiredOtpCodeError() { return 'Your verification code expired. Resend code to get a new one.' }

    get titleText() { return 'Verify your identity' }
    get headerCopyText() { return 'We sent your verification code to:' }
    get maskedPhoneText() { return `***-***- ${this.phone.slice(-4)}` }
    get reasonText() { return 'This helps us confirm your identity and secure your account.' }
    get verifyIdentityText() { return 'Verify identity' }
    get didntReceiveText() { return 'Didn\'t receive a code?' }
    get tryAgainText() { return 'Try again.' }

    //Methods
    async isDisplayed() {
        await this.verifyOTPContainer.waitForDisplayed({ timeout: 30000 })
        await browser.addStep(`Verify URL ${await browser.getUrl()} is the verify profile url`, (await browser.getUrl()).includes(this.pagePath))
        await browser.addStep('Verify user is on Verify Profile Page', await this.verifyOTPContainer.isDisplayedInViewport({ timeout: 5000 }))
    }

    async verifyUserOnVerifyProfilePage() {
        await this.isDisplayed()
    }

    async fillOTP(otpCode) {
        await browser.waitForPageToLoad()
        await this.isDisplayed()
        await this.otpInputs[0].waitForExist({ timeout: 30000 })
        for (let i = 0; i < otpCode.length; i++) {
            await this.otpInputs[i].setValue(otpCode[i])
        }
    }

    async clearOtp() {
        for (const elem of (await this.otpInputs).values()) {
            await elem.clearFieldValue()
        }
    }

    async fillVerifyFormAndSubmit(otpCode) {
        this.logger.log('Filling OTP: ', otpCode)
        await this.fillOTP(otpCode)
        await this.continueButton.waitForClickable()
        await this.continueButton.click()
    }

    async fillOTPAndContinue(otpCode) {
        await this.fillVerifyFormAndSubmit(otpCode)
        return new MXPConfirmProfilePage(this.email)
    }

    async fillOTPAndContinueToAdditionalInfo(otpCode) {
        await this.fillVerifyFormAndSubmit(otpCode)
        return new MXPAdditionalInfoPage(this.email)
    }

    async fillOTPAndContinueToCantVerifyPage(otpCode) {
        this.logger.log('Filling OTP: ', otpCode)
        await this.fillVerifyFormAndSubmit(otpCode)
        return new MXPCantVerifyAtThisTimePage(this.email)
    }

    async validateBadCodes() {
        this.logger.log('validateBadCodes | Validating wrong code: ', this.wrongCode)
        await this.fillOTP(this.wrongCode)
        await this.continueButton.waitForClickable()
        await this.continueButton.click()
        await browser.addStep('Verify error message is displayed for wrong code', await browser.waitUntil(async () => this.otpError.isDisplayed()))
        await this.otpError.validateText(this.badOtpCodeError)
        await this.clearOtp()

        await this.fillOTP(this.invalidCode)
        await browser.addStep('Verifying invalid code using string shouldn\t work', !await this.continueButton.isEnabled())
    }

    async validateExpiredCode(otpCode) {
        this.logger.log('Pausing for 10+ minutes to get expired code, current code: ', otpCode)
        await browser.pause(660000) //This is the expiration time. I will request to the dev team to update in lower env so this test will be skipped
        this.logger.log('10+ minutes has passed. Validating expired code: ', otpCode)
        await this.fillOTP(otpCode)
        await this.continueButton.waitForClickable()
        await this.continueButton.click()
        await browser.addStep('Verify error message is displayed for expired code', await browser.waitUntil(async () => this.otpError.isDisplayed()))
        await this.otpError.validateText(this.expiredOtpCodeError)
    }

    async resendAndValidateCodeOnExpiredCode(otpCode, phoneNumber) {
        this.validateExpiredCode(otpCode)
        this.logger.log('Resending code')
        await browser.pause(660000) //This is the expiration time. I will request to the dev team to update in lower env so this test will be skipped
        await this.resendCodeButton.click()
        const newOtp = await getVerificationCodeFromSMS(phoneNumber)
        await browser.addStep(`Verify new otp code ${newOtp} is received and different from old otp code ${otpCode}: `, newOtp !== otpCode)
        this.logger.log('Using new OTP code to fill')
        return await this.fillOTPAndContinue(newOtp)
    }

    async resendAndValidateCodeBeforeExpiration(otpCode, phoneNumber) {
        this.logger.log('Pausing for 10s to get new code, current code: ', otpCode)
        await browser.pause(10000)
        this.logger.log('Retrieving new code')
        await this.resendCodeButton.click()
        const newOtp = await getVerificationCodeFromSMS(phoneNumber)
        await browser.addStep(`Verify new otp code ${newOtp} is received and the same as the old otp code ${otpCode}`, newOtp === otpCode)
    }

    async validateContent() {
        await this.isDisplayed()
        await this.title.validateText(this.titleText)
        await this.copyOne.validateText(this.headerCopyText)
        await this.maskedPhone.validateText(this.maskedPhoneText)
        await this.continueButton.validateText(this.verifyIdentityText)
        await this.resendCopy.validateText(`${this.didntReceiveText} ${this.tryAgainText}`)
        await this.resendCodeButton.validateText(this.tryAgainText)
    }
}

module.exports = MXPVerifyProfile