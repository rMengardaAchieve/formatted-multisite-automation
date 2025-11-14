/**
 * @author drodriguezFDR
 * @date 04-17-2023
*/
const auth0Api = require('../../../../../utils/apis/auth0-api.js')
const utils = require('../../../../../utils/utils.js')
const BasePage = require('../../../acx_auth_base_page.js')
const AccountVerifiedPage = require('../../custom_pages/account_verified_page.js')
const puppeteer = require('puppeteer')

class EmailVerifyAccountPage extends BasePage {

    constructor(email) {
        super()
        this.email = email
    }

    get pagePath() { return '/verified' }
    get verifyPartialPath() { return '/email-verification' }
    get title() { return $('h1') }
    get subtitle() { return $('[data-testid=text-container] > span') }
    get items() { return $$('[data-testid=text-container] > div span[class*=Typo]') }

    get emailTitleContent() { return 'Verify account' }
    // MXP
    get mxpAccountVerifiedPageContent() {
        return {
            title: 'Success! We\'ve verified your email.',
            subtitle: 'You now have access to:',
            items: [
                'Personalized debt solutions',
                'Innovative technology to help manage your debt',
                'Support from our debt experts'
            ]
        }
    }

    get mxpVerifyAccountContent() {
        return {
            subject: 'Verify Account',
            content: [
                'Verify your email',
                'To complete your profile, you’ll need to verify your email address. This helps us make sure it’s',
                'really you.',
                'Verify',
                'Having trouble? You can also copy and paste the following',
                'link into your browser:',
                `https://login-achieve-${utils.getEnvFixed()}.ffngcp.com/u/email-verification`,
                'Privacy PolicyUnsubscribe',
                `&copy; ${new Date().getFullYear()}. All rights reserved. Achieve.`,
                '1875 S Grant St, San Mateo, CA.'
            ]
        }
    }

    //Generic Methods for MoLO
    async getVerifyAccountUrlFromEmail() {
        let emailBody = await this.getEmailContent(this.email, this.mxpVerifyAccountContent.subject)
        let emailFormatted = this.removeEmailStyling(emailBody, this.emailTitleContent)
        this.logger.log(emailFormatted.find(element => element.includes(this.verifyPartialPath)))
        return emailFormatted.find(element => element.includes(this.verifyPartialPath))
    }

    async verifyAccount() {
        await browser.url(await this.getVerifyAccountUrlFromEmail())
        return new AccountVerifiedPage(this.email)
    }

    //This method will create a new browser instance in background using puppeteer to verify the user account.
    //Verify behavior is handled by Auth0 and we cannot use the Auth0 API.
    async verifyAccountOnBackground() {
        const feBackgroundBrowser = await puppeteer.launch()
        const page = await feBackgroundBrowser.newPage()
        await page.goto(await this.getVerifyAccountUrlFromEmail())
        //This method will not return a new page because is a background process to verify the account and that is the unique scope
    }

    //MXP
    async isDisplayed() {
        await browser.waitForUrl(this.pagePath)
        await this.title.waitForDisplayed()
    }

    async verifyMXPAccountVerificationEmailAfterSignUp(wasSent = false) {
        if (wasSent) {
            await this.getEmailFromMailosaur(this.email, this.mxpVerifyAccountContent.subject, false)
        } else {
            await browser.pause(3500) //Wait for potential email send
            await this.verifyEmailIsNotPresent(this.email, this.mxpVerifyAccountContent.subject)
        }
    }

    async verifyMXPAccountContentAndVerifyAccount() {
        let emailContent = (await this.getEmailContent(this.email, this.mxpVerifyAccountContent.subject, false)).replace(/(\r\n|\n|\r)/gm, '')
        let emailContentFormatted = this.removeEmailStyling(emailContent, this.mxpVerifyAccountContent.content[0])
        let verifyAccountUrl = emailContentFormatted[6]
        for (const [index, elem] of emailContentFormatted.entries()) {
            this.logger.log(elem)
            this.logger.log(`verifyMXPAccountContentAndVerifyAccount | Element content: ${elem}`)
            await browser.addStep(`Validating content: Expected: "${this.mxpVerifyAccountContent.content[index]}"`, elem.includes(this.mxpVerifyAccountContent.content[index]))
        }

        await browser.url(verifyAccountUrl)
        await this.verifyMXPAccountVerifiedPage()
        await this.verifyUserHasBeenVerifiedInCAS()
    }

    async verifyMXPAccountVerifiedPage() {
        await this.isDisplayed()
        await this.title.validateText(this.mxpAccountVerifiedPageContent.title)
        await this.subtitle.validateText(this.mxpAccountVerifiedPageContent.subtitle)
        for (const [index, elem] of await this.items.entries()) {
            await elem.validateText(this.mxpAccountVerifiedPageContent.items[index])
        }
    }

    async verifyUserHasBeenVerifiedInCAS() {
        let auth0Data = await auth0Api.getUserInfoByEmail(this.email)
        await browser.addStep('Validating user has been verified in CAS', auth0Data.email_verified)
    }

}

module.exports = EmailVerifyAccountPage