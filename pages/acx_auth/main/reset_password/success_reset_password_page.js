/**
 * @author drodriguezFDR
 * @date 10-26-2022
*/

const AuthBasePage = require('../../acx_auth_base_page.js')
const utils = require('../../../../utils/utils.js')
const dateFormat = require('dateformat')
let date = new Date().toLocaleString('en-US', { timeZone: 'US/Central' })

class SuccessResetPage extends AuthBasePage {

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
    get title() { return $('section > h1') }
    get subtext() { return $('section p') }
    get backToSignIn() { return $('section a') }

    get passwordChangedEmailSubject() { return 'Achieve password change confirmation' }
    get passwordChangedTitleContent() { return 'Your password was changed' }
    get passwordChangedEmailContent() {
        return [
            this.passwordChangedTitleContent,
            this.email,
            'We\'re confirming that the password for your Achieve account was changed.',
            'About this change',
            '${dateFormat}',
            '${cityFormat}',
            '${ipFormat}',
            'Didn\'t change your password?',
            'Contact Achieve Member Services if you believe your password has been compromised.',
            `Privacy PolicyUnsubscribe &copy; ${new Date().getFullYear()} All rights reserved. Achieve. 1875 S Grant St, San Mateo, CA.`,
        ]
    }

    //Content
    get titleContent() { return 'New password created!' }
    get subtextContent() { return 'You successfully created your new password. Please go back to sign in.' }
    get backContent() { return 'Back to sign in' }

    //Methods
    async verifyPasswordChangedDateFormat(dateInfo) {
        let emailDate = dateInfo.split('on ')  // [ '9:49 am (-03) ', 'Monday, April 03, 2023' ]
        this.logger.log(emailDate)

        this.logger.log('Email Date: ' + emailDate[1])
        this.logger.log('dateFormat CDT: ' + dateFormat(date, 'dddd, mmmm dd, yyyy'))

        await browser.addStep('Verifying time is correct', /(([0]?[1-9]|1[0-2])(:[0-5]\d)( [ap][m]))/gm.test(emailDate[0]))
        await browser.addStep('Verifying date is correct', dateFormat(date, 'dddd, mmmm dd, yyyy') == emailDate[1])
    }

    async isDisplayed() {
        await this.title.waitForExist()
        await this.backToSignIn.waitForExist()
        await this.backToSignIn.waitForDisplayed()
        await this.backToSignIn.waitForClickable()
        this.logger.log('isDisplayed | Success reset password page loaded')
    }

    async goBackToSignIn() {
        await this.isDisplayed()
        await this.backToSignIn.click()
    }

    async validatePasswordChangedEmailContent() {
        let emailContent = (await this.getEmailContent(this.email, this.passwordChangedEmailSubject)).replace(/(\r\n|\n|\r)/gm, '')
        let emailContentFormatted = this.removeEmailStyling(emailContent, this.passwordChangedTitleContent)

        //Verifying custom data
        await this.verifyPasswordChangedDateFormat(emailContentFormatted[4])
        await browser.addStep('Verifying address format', (emailContentFormatted[5].split(',')).length == 3)
        await browser.addStep('Verifying IP format: ', utils.isIp(emailContentFormatted[6]) === true)

        //Verifying Static content
        for (const [index, elem] of emailContentFormatted.entries()) {
            //Index 4,5,6 were verified above on custom data comment for different behaviors.
            if (index < 4 || index > 6) {
                await browser.addStep('Validating email content: ', elem.includes(this.passwordChangedEmailContent[index]))
            }
        }

    }

    async validatePageContent() {
        await this.isDisplayed()
        await this.title.validateText(this.titleContent)
        await this.subtext.validateText(this.subtextContent)
        await this.backToSignIn.validateText(this.backContent)
    }
}

module.exports = SuccessResetPage

