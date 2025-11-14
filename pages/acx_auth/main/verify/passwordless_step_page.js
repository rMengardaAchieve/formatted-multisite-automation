/**
 * @author drodriguezFDR
 * @date 09-23-2022
*/
const AuthBasePage = require('../../acx_auth_base_page.js')

class PasswordlessPage extends AuthBasePage {
    get singlePagePath() { return '/verify' }
    get pagePath() { return `/signin${this.singlePagePath}` }

    get pageInfo() {
        return {
            title: `Login-passwordless ${super.titleStructure}`
        }
    }

    //Tracking Page Data
    get trackingSignInPath() { return 'Signin' }
    get trackingPageTitle() { return `${this.trackingSignInPath}${this.singlePagePath}` }
    get trackingPageName() { return `${this.trackingPageTitle}` }
    get trackingPagePath() { return `${this.trackingPageTitle}` }

    get otpSubject() { return 'Access code for Achieve' }

    constructor(email) {
        super()
        this.email = email
    }

    //Locators
    get title() { return $('[data-testid="confirm-identity"], h1') }
    get subtitle1() { return $('form > div:nth-child(2) > span:nth-child(1), header > div:nth-of-type(2) > p') }
    get subtitle2() { return $('form > div:nth-child(2) > span:nth-child(2), form > p') }

    get otpField3_0() { return $('input[type=text]') }
    get otpFieldsToClear() { return $$('input[type=tel]') }

    get backBtn() { return $('header > a') }
    get verifyBtn() { return $('button[class*=VerifyForm][type=submit], button[type=submit][value=default]') }
    get didntReceiveCode() { return $('[data-testid="trouble-signin-copy"]') }
    get resendCodeBtn() { return $('[class*=form-resend] > button') }
    get newOtpSent() { return $('//span[contains(@class,"VerifyForm_otp-resent-text")]') }
    get sendingNewCode() { return $('//*[contains(@class,"VerifyForm_loading-text")]') }

    // Multiple locator until release new auth0 update
    get errorMessage() { return $('//*[contains(@class,"error-text") or contains(@id,"error-element-code")]') }

    //Content
    get titleText() { return 'Confirm your identity' }
    get subtitle1Text() { return `We sent your verification code to: ${this.getMaskedEmail(this.email)}` }
    get subtitle2Text() { return 'Please check your email for the verification code. Make sure to check your spam folder. Your code will expire in 10 minutes.' }
    get backBtnText() { return 'Back' }
    get verifyBtnText() { return 'Confirm identity' }
    get didntGetCodeText() { return "Haven't received your code? You can request a new code in 1 minute and 33 seconds" }
    get didntGetCodeTextRegex() { return /^Haven't received your code\? You can request a new code in \d+ minute(?:s)? and \d+ second(?:s)?$/ }
    get resendCodeText() { return 'Send new code' }
    get errorMessageText() { return 'Code is invalid or has expired.' }
    get sendingNewCodeText() { return 'New code on its way…' }
    get otpSentMessage() { return 'Your verification code was resent.' }

    get emailTitleContent() { return 'Confirm your identity' }
    get emailContent() {
        return [
            this.emailTitleContent,
            '${otpCode}',
            'Please copy and enter this code to verify your account.',
            'This code expires in 10 minutes.',
            'Privacy',
            'PolicyUnsubscribe',
            `&copy; ${new Date().getFullYear()}. All rights reserved. Achieve.`,
            '1875 S Grant St, San Mateo, CA.'
        ]
    }

    //Tracking Events
    get ehTrackingPageData() {
        return {
            pageTitle: this.trackingPageTitle,
            pageName: this.trackingPageName,
            pagePath: this.trackingPagePath,
        }
    }

    getEhConfirmClickTracking(email) {
        return {
            'application': `${this.acxAuthRepoName}`,
            'application_data': {
                ...this.getCommonApplicationDataWithoutFlowEvent(this.ehTrackingPageData), ...{
                    'flow_step_name': `${this.trackingSignInPath} | ${this.trackingSignInPath}${this.singlePagePath}: Verify Click`,
                    'form_email': email
                }
            },
            'event_action': 'event',
            'event_name': `${this.acxAuthRepoName} | ${this.trackingSignInPath}${this.singlePagePath} - Verify Click`,
        }
    }

    getEhVerifyErrorTracking(email) {
        return {
            'application': `${this.acxAuthRepoName}`,
            'application_data': {
                ...this.getCommonApplicationDataWithoutFlowEvent(this.ehTrackingPageData), ...{
                    'form_email': email
                }
            },
            'event_action': 'event',
            'event_name': `${this.acxAuthRepoName} | ${this.trackingSignInPath}${this.singlePagePath} - Verify Error`,
        }
    }

    getEhSendNewCodeTracking(email) {
        return {
            'application': `${this.acxAuthRepoName}`,
            'application_data': {
                ...this.getCommonApplicationDataWithoutFlowEvent(this.ehTrackingPageData), ...{
                    'flow_step_name': `${this.trackingSignInPath} | ${this.trackingSignInPath}${this.singlePagePath}: Send New Code Click`,
                    'form_email': email
                }
            },
            'event_action': 'event',
            'event_name': `${this.acxAuthRepoName} | ${this.trackingSignInPath}${this.singlePagePath} - Send New Code Click`,
        }
    }

    //Methods
    getMaskedEmail(email) {
        let emailDomain = email.split('@')[1]
        this.logger.log(`Masked email: ${email[0] + '********@'}${emailDomain}`)

        return `${email[0] + '********@'}${emailDomain}`
    }
    async isDisplayed() {
        this.logger.log('PasswordlessPage | isDisplayed | Waiting to page to be displayed')
        await this.title.waitForExist()
        await this.title.waitForDisplayed()
        await this.otpField3_0.waitForExist()
        await this.otpField3_0.waitForDisplayed()

    }

    async fillCode(otp) {
        await this.title.waitForExist()
        await this.title.waitForDisplayed()
        this.logger.log(`fillCode | Entering OTP: ${otp}`)

        await (await this.otpField3_0).waitForDisplayed({ timeout: 30000 })
        await (await this.otpField3_0).setValue(otp)

        await this.verifyBtn.waitForEnabled()
    }

    async fillCodeAndContinue(otp) {
        await this.fillCode(otp)
        await this.verifyBtn.waitForClickable()
        await this.verifyBtn.jsClick()
    }

    async fillCodeAndContinueToPxpReviewVerification(otp, isVerificationOk = true) {
        this.logger.log(`fillCodeAndContinueToReviewVerification | Clicking on "${this.verifyBtnText}" button. Will leave ${this.pagePath} page? = ${isVerificationOk}`)
        await this.fillCodeAndContinue(otp)
        if (isVerificationOk) {
            const PXPReviewVerification = require('../../../external_sites/growth/pxp_reverification_page.js')
            return new PXPReviewVerification()
        }
    }

    async fillCodeAndContinueToPxpReviewInformation(otp, isVerificationOk = true) {
        this.logger.log(`fillCodeAndContinueToReviewInformation | Clicking on "${this.verifyBtnText}" button. Will leave ${this.pagePath} page? = ${isVerificationOk}`)
        await this.fillCodeAndContinue(otp)
        if (isVerificationOk) {
            const PXPReviewInformation = require('../../../external_sites/growth/pxp_review_information_page.js')
            return new PXPReviewInformation()
        }
    }

    async fillCodeAndContinueToPxpEligiblity(otp) {
        this.logger.log(`fillCodeAndContinue | Clicking on "${this.verifyBtnText}" button.`)
        await this.fillCodeAndContinue(otp)

        const pxpEligibilityPage = require('../../../external_sites/growth/mp_landing_page.js')
        return new pxpEligibilityPage()
    }

    async fillCodeAndContinueToPxpExperimental(otp) {
        this.logger.log(`fillCodeAndContinue | Clicking on "${this.verifyBtnText}" button.`)
        await this.fillCodeAndContinue(otp)

        const pxpExperimentalPage = require('../../../external_sites/growth/mp_experimental_page.js')
        return new pxpExperimentalPage()
    }

    async fillCodeAndContinueToNextStep(otp) {
        await this.fillCode(otp)
        await this.verifyBtn.waitForClickable()
        await this.verifyBtn.jsClick()
        await this.verifyBtn.waitForDisplayed({ reverse: true })
        //This step will not return a new instance. It's a dynamic method to be used for any app. Will be handled by each team
    }

    async fillCodeAndContinueToMXPCreateProfilePage(otp) {
        await this.fillCode(otp)
        this.logger.log(`fillCodeAndContinue | Clicking on "${this.verifyBtnText}" button.`)
        await this.verifyBtn.waitForClickable()
        await this.verifyBtn.jsClick()

        const mxpCreateProfilePage = require('../../../acx_dashboard/mxp/onboarding/create_profile/mxp_create_profile_page.js')
        return new mxpCreateProfilePage()
    }

    async getOtpCodeFromEmail(isIncomingEmail = true, deleteEmail = false) {
        this.logger.log(`getOtpCodeFromEmail | Getting code from email: ${this.email}. With subject: ${this.otpSubject}`)
        let emailInfo = await this.getEmailFromMailosaur(this.email, this.otpSubject, isIncomingEmail, deleteEmail)
        let bodySanity = (emailInfo.html.body).replace(/(<([^>]+)>)/ig, '')

        // eslint-disable-next-line no-useless-escape
        this.logger.log('OTP Code: ' + bodySanity.match(/(\d{6})/ig)[0])
        return bodySanity.match(/(\d{6})/ig)[0]
    }

    async getOtpEmailInfo(isIncomingEmail = true) {
        this.logger.log(`getOtpEmailInfo | Getting code from email: ${this.email}. With subject: ${this.otpSubject}`)
        return await this.getEmailFromMailosaur(this.email, this.otpSubject, isIncomingEmail)
    }

    async validateInvalidOTPCode(otp) {
        await this.fillCodeAndContinueToPxpReviewVerification(otp, false)
        await this.errorMessage.waitForExist()
        await this.errorMessage.waitForDisplayed()
        await this.errorMessage.validateText(this.errorMessageText)
    }

    async validateContent() {
        await this.isDisplayed()
        await this.title.validateText(this.titleText)
        await this.subtitle1.validateText(this.subtitle1Text)
        await this.subtitle2.validateText(this.subtitle2Text)
        await this.backBtn.validateText(this.backBtnText)
        await this.verifyBtn.validateText(this.verifyBtnText)
        await this.sharedAuthElements.validateBackToAchieveContent()
        await browser.addStep('Verifying Haven\'t received your code? text:', this.didntGetCodeTextRegex.test(this.didntGetCodeText))
        await this.resendCodeBtn.validateText(this.resendCodeText)

        await this.sharedAuthElements.validateFooter(false)
    }

    async verifyBack() {
        await this.backBtn.waitForExist()
        await this.backBtn.waitForDisplayed()
        await this.backBtn.click()
    }

    async getNewOtpCode() {
        await this.resendCodeBtn.waitForExist()
        await this.resendCodeBtn.waitForClickable()
        await this.resendCodeBtn.click()
        await this.clearOtp()
    }

    async clearOtp() {
        for (const elem of (await this.otpFieldsToClear).values()) {
            await elem.clearFieldValue()
        }
    }

    async validateOtpEmailContent() {
        let emailContent = (await this.getEmailContent(this.email, this.otpSubject)).replace(/(\r\n|\n|\r)/gm, '')
        let emailContentFormatted = this.removeEmailStyling(emailContent, this.emailTitleContent)

        for (const [index, elem] of emailContentFormatted.entries()) {
            if (index == 1) {
                await browser.addStep('Validating OTP format: ', (elem.match(/^\d{6}$/)).length == 1)
            } else {
                await browser.addStep('Validating email content: ', elem.includes(this.emailContent[index]))
            }
        }
    }

    //Tracking validations
    async validateTrackingEvents(email) {
        await this.isDisplayed()
        //Verify code and error tracking
        this.logger.log('PasswordlessPage | validateTrackingEvents | Page is displayed.')
        await this.fillCodeAndContinueToPxpReviewVerification('111111', false)
        await this.validateTracking(this.getEhConfirmClickTracking(email))
        await this.validateTracking(this.getEhVerifyErrorTracking(email))

        //Send new code test
        await this.resendCodeBtn.waitForExist()
        await this.resendCodeBtn.waitForClickable()
        await this.resendCodeBtn.click()
        await this.validateTracking(this.getEhSendNewCodeTracking(email), true)
    }

    async verifyUnauthorizedErrorModalUsingDirectUrl() {
        await this.navigate()
        await this.somethingWentWrongModal.verifyContent()
        await this.somethingWentWrongModal.goToSignIn()
    }

    async verifyUnauthorizedErrorModalAfterRefresh() {
        await this.isDisplayed()
        await browser.refresh()
        await this.somethingWentWrongModal.verifyContent()
        await this.somethingWentWrongModal.goToSignIn()
    }

}

module.exports = PasswordlessPage