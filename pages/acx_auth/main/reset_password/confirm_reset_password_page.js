/**
 * @author drodriguezFDR
 * @date 10-26-2022
*/
const BasePage = require('../../acx_auth_base_page.js')
const ExpiredResetPasswordPage = require('./expired_password_page.js')
const SetPasswordPage = require('./set_password_page.js')

class ConfirmResetPasswordPage extends BasePage {
    get pagePath() { return '/reset-password' }
    get resetEmailSubject() { return 'Password Change Request' }
    get pageInfo() {
        return {
            title: `Reset-password ${super.titleStructure}`
        }
    }

    constructor(email) {
        super()
        this.email = email
    }

    //Locators
    get backBtn() { return $('#back-to-signin-link') }
    get title() { return $('section > h1') }
    get subtitle() { return $('section > p') }
    get resendEmailBtn() { return $('form > button[value="resend-email-action"]') }
    get goBackBtn() { return $('.ulp-alternate-action button') }

    //Page Content
    get titleContent() { return 'Email sent' }
    get subtitleContent() { return 'Check your email for instructions to create your new password now.' }
    get resendBtnContent() { return 'Resend Email' }
    get backContent() { return 'Back' }
    get goBackContent() { return 'Go back' }

    //Email Content
    get emailTitleContent() { return 'Create your new password' }
    get emailContent3_0() {
        return [
            this.emailTitleContent,
            'Hi ${firstname},',
            'We received a request to change your Achieve account password. You can create a new password here:',
            'Reset Password',
            'Create new password',
            'If this wasn’t your request, you can safely disregard this email.',
            'Having trouble viewing this email? Select this link and paste into your browser.',
            '- The Achieve Team',
            'Privacy',
            'PolicyUnsubscribe',
            `&copy; ${new Date().getFullYear()}. All rights reserved. Achieve.`,
            '1875 S Grant St, San Mateo, CA.'
        ]
    }

    //Methods
    async isDisplayed() {
        await this.title.waitForExist()
        await this.subtitle.waitForExist()
        await this.subtitle.waitForDisplayed()
        this.logger.log('isDisplayed | Confirm Reset password page loaded')
    }

    async verifyContent() {
        await this.isDisplayed()
        await this.title.validateText(this.titleContent)
        await this.subtitle.validateText(this.subtitleContent)
        await this.subtitle.validateText(this.subtitleContent)
        await this.backBtn.validateText(this.backContent)
        await this.goBackBtn.waitForExist({ reverse: true })
        //await this.goBackBtn.validateText(this.goBackContent)
    }

    async verifyGoBackBtn() {
        await this.isDisplayed()
        await this.goBackBtn.click()
    }

    async verifyBackBtn() {
        await this.isDisplayed()
        await this.backBtn.click()
    }

    async confirmEmailAndGoToUrl() {
        await browser.url(await this.getResetUrlFromEmail())
        this.logger.log('confirmEmailAndGoToUrl | Going to url received in reset password email')
        return new SetPasswordPage(this.email)
    }

    async confirmEmailAndGoToExpiredUrl() {
        await browser.url(await this.getResetUrlFromEmail(false))
        this.logger.log('confirmEmailAndGoToExpiredUrl | Going to url received in reset password email')
        return new ExpiredResetPasswordPage()
    }

    async getResetUrlFromEmail(isIncomingEmail = true) {
        let emailBody = await this.getEmailContent(this.email, this.resetEmailSubject, isIncomingEmail)
        this.logger.log('getResetUrlFromEmail | Getting reset password link from the email body')
        let hrefHelper = emailBody.match(/Having trouble viewing this email\?(.*)browser./g)[0]
        return hrefHelper.match(/href="([^"]*)/)[1]
    }

    async validateResetPasswordEmailContent(firstname) {
        let emailContent = (await this.getEmailContent(this.email, this.resetEmailSubject)).replace(/(\r\n|\n|\r)/gm, '')
        let emailContentFormatted = this.removeEmailStyling(emailContent, this.emailTitleContent)

        for (const [index, elem] of emailContentFormatted.entries()) {
            this.logger.log(`validateResetPasswordEmailContent | Element content: ${elem}`)
            if (index == 1) {
                await browser.addStep('Validating greeting: ', elem == (this.emailContent3_0[index]).replace('${firstname}', firstname))
            } else {
                await browser.addStep(`Validating content: Expected: "${this.emailContent3_0[index]}"`, elem.includes(this.emailContent3_0[index]))
            }
        }

    }
}

module.exports = ConfirmResetPasswordPage

