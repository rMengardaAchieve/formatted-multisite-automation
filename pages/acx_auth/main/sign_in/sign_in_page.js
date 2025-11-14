/**
 * @author drodriguezFDR
 * @date 09-23-2022
*/
const AcxAuthBasePage = require('../../acx_auth_base_page.js')
const CreatePasswordPage = require('../reset_password/create_password_page.js')
const PasswordPage = require('./password_step_page.js')
const PasswordlessPage = require('../verify/passwordless_step_page.js')
const PrivacySectionPage = require('../shared_components/shared_auth_elements.js')
const utils = require('../../../../utils/utils.js')
const eventHorizonUtil = require('../../../../utils/event_horizon.js')
const CheckEmailPage = require('../reset_password/check_email_page.js')

class SignInPage extends AcxAuthBasePage {
    //Paths and Urls
    get pagePath() { return utils.isAchieveExecution() ? '/signin' : '/login' }
    get spanishBannerPath() { return '/acceso' }
    get spanishBannerByParam() { return '?lang=es' }
    get uLoginRedirectionUrl() { return this.baseUrl + this.pagePath + '?iss=' + (new PasswordPage()).uLoginUrl }

    get pageInfo() {
        return {
            title: 'Sign In | Achieve',
            canonical: this.baseUrl + this.pagePath
        }
    }

    constructor() {
        super()
        this.privacySection = new PrivacySectionPage()
    }

    //Tracking Page Data
    get trackingPageTitle() { return 'Signin' }
    get trackingPageName() { return this.trackingPageTitle }
    get trackingPagePath() { return this.trackingPageTitle } //Re-used value for Signin page

    //Locators
    get loadingSpinner() { return $('svg.MuiCircularProgress-svg') }
    get title() { return $('[data-testid="email-form-welcome-back-title"]') }
    get subtitle() { return $('[data-testid="sign-in-subtitle"]') }
    get emailLabel() { return $('//label') }
    get emailInput() { return $('[id=mui-1], [data-testid=email-form-sign-in]') }
    get continueBtn() { return $('button[type=submit]') }

    //Spanish Banner
    get spanishBannerLabel() { return $('section[class^="Banner_banner-section"] span > span') }
    get spanishBannerLink() { return $('section[class^="Banner_banner"] span > a') }
    get spanishBannerCloseBtn() { return $('section[class^="Banner_banner"] button') }

    //Site content
    get signInTitle() { return 'Welcome to Achieve!' }
    get signInSubtitle() { return 'You can use your Achieve account to sign in to your dashboard.' }
    get emailLabelText() { return 'Enter your email' }
    get continueText() { return 'Continue' }

    //Error messages
    get errorMessage() { return $('[id*=helper-text], [class*=helperText-EmailForm_form-email] > span') }
    get wrongEmailText() { return 'We don\'t recognize this email. Please try again. Use the same email associated with your dashboard, offers or in progress application.' }
    get invalidEmailText() { return 'Please enter a valid email address.' }

    //Get started section
    getNotMemberContainer2_0() { return '//section[contains(@class,"NotMemberAchieve_section")]//span' }
    get notMemberContainer() { return $(`${this.getNotMemberContainer2_0()}`) }
    get notMemberLink() { return $(`${this.getNotMemberContainer2_0()}/a`) }

    get notMemberText3_0() { return $('[class^="NotMemberAchieve_text"] > span') }
    get notMemberLink3_0() { return $('[class*="NotMemberAchieve_explore-link"]') }

    //Not a member Content
    get notAMemberContent() {
        return {
            question: 'Not a member?',
            linkText: 'Get started',
            subtext: 'on your debt-free financial future!',
            href: this.baseUrl + 'get-started'
        }
    }

    get notAMemberContent3_0() {
        return {
            question: 'Not a member? Take control of your financial future today.',
            href: this.baseUrl + '/get-started'
        }
    }

    //Spanish banner
    get spanishBannerContent() { return 'Para obtener más ayuda en español, llámenos al' }
    get spanishBannerPhoneContent() { return '1-800-297-5879' }

    //Trackings
    get ehTrackingPageData() {
        return {
            pageTitle: this.trackingPageTitle,
            pageName: this.trackingPageName,
            pagePath: this.trackingPagePath,
        }
    }

    get ehInputFieldClickTracking() {
        return {
            'application': `${this.acxAuthRepoName}`,
            'application_data': {
                ...this.getCommonApplicationDataWithFlowEvent(this.ehTrackingPageData), ...{
                    'flow_step_name': 'Signin | Signin: Input Click'
                }
            },
            'event_action': 'event',
            'event_name': `${this.acxAuthRepoName} | Signin - Input Click`,
        }
    }

    getEhButtonClickTracking(email) {
        return {
            'application': `${this.acxAuthRepoName}`,
            'application_data': {
                ...this.getCommonApplicationDataWithFlowEvent(this.ehTrackingPageData), ...{
                    'flow_step_name': 'Signin | Signin: Button Click',
                    'form_email': email
                }
            },
            'event_action': 'event',
            'event_name': `${this.acxAuthRepoName} | Signin - Button Click`,
        }
    }

    getEhButtonSigninStarted(email) {
        return {
            'application': `${this.acxAuthRepoName}`,
            'application_data': {
                ...this.getCommonApplicationDataWithoutFlowEvent(this.ehTrackingPageData), ...{
                    'form_email': email
                }
            },
            'event_action': 'event',
            'event_name': `${this.acxAuthRepoName} | Signin - Signin Started`,
        }
    }

    //Methods
    async setEmail(newEmail) {
        this.email = newEmail
    }

    async waitForPageToDisplayed() {
        await browser.waitUntil(async () => { return (await browser.getUrl()).includes(this.baseUrl + this.pagePath) })
        await browser.waitForPageToLoad()
    }

    async navigateToSignInUsingQueryParams(queryParams) {
        if (queryParams[0] !== '?') queryParams = '?' + queryParams
        this.logger.log('Navigating to ' + this.baseUrl + this.pagePath + queryParams)
        await browser.url(this.baseUrl + this.pagePath) + queryParams
        await browser.waitForPageToLoad()
    }

    async doSilentLogin(url, encryptedEmail) {
        this.logger.log(`Navigating to: ${this.baseUrl}${this.pagePath}?url=${url}&ct=${encryptedEmail}`)
        await browser.url(`${this.baseUrl}${this.pagePath}?url=${url}&ct=${encryptedEmail}`)
        await browser.waitForPageToLoad()
    }

    async isDisplayed() {
        await this.waitForPageToDisplayed()
        await this.emailInput.waitForExist()
        await this.emailInput.waitForDisplayed()
        await this.loadingSpinner.waitForDisplayed({ reverse: true })
    }

    async fillSignInFormAndContinue(email) {
        await this.isDisplayed()
        this.logger.log('Login with email ' + email)
        await this.emailInput.waitForDisplayed()
        await this.emailInput.setValue(email)
        await this.continueBtn.waitForEnabled()
        await this.continueBtn.click()
    }

    async doSignInWithPassword(email) {
        await this.fillSignInFormAndContinue(email)
        return new PasswordPage(email)
    }

    async doSignInPasswordless(email) {
        await this.isDisplayed()
        await this.fillSignInFormAndContinue(email)
        return new PasswordlessPage(email)
    }

    async doSignInWithPasswordUsingQueryParam(url, email) {
        await this.navigateToSignInUsingQueryParams(url)
        await this.fillSignInFormAndContinue(email)
        return new PasswordPage(email)
    }

    async doSignInPasswordlessUsingQueryParams(url, email) {
        await this.navigateToSignInUsingQueryParams(url)
        await this.fillSignInFormAndContinue(email)
        return new PasswordlessPage(email)
    }

    async doOtpSilentLogin(url, email, ctEncryptedEmail) {
        await this.doSilentLogin(url, ctEncryptedEmail)
        return new PasswordlessPage(email)
    }

    async doPasswordSilentLogin(url, email, ctEncryptedEmail) {
        await this.doSilentLogin(url, ctEncryptedEmail)
        return new PasswordPage(email)
    }

    async doSignInAndGoToCreatePassword(email) {
        await this.fillSignInFormAndContinue(email)
        return new CreatePasswordPage(email)
    }

    async doSignInAndGoToCheckEmailStep(email) {
        await this.fillSignInFormAndContinue(email)
        return new CheckEmailPage(email)
    }

    async verifyErrorMessageIsDisplayed() {
        await this.errorMessage.waitForExist()
        await this.errorMessage.waitForDisplayed()
    }

    async validateSignInForm() {
        await this.emailInput.waitForDisplayed()
        //Partial valid email
        await this.emailInput.setValue('1234')
        await browser.addStep('Verifying Sign in button still disabled without @', await this.continueBtn.isClickable() === false)

        //Valid email
        await this.emailInput.setValue('@gmail.com')
        await browser.addStep('Verifying Sign in button is enabled with valid email', await this.continueBtn.isClickable() === true)
        await this.emailInput.clearFieldValue()

        //Invalid email
        await browser.addStep('Verifying Sign in button is disabled with empty value', await this.continueBtn.isClickable() === false)
        await this.emailInput.setValue('test1234")@gmail.com')
        await browser.keys(['Tab'])
        await this.errorMessage.waitForDisplayed()
        await this.errorMessage.validateText(this.invalidEmailText)
        await browser.addStep('Verifying Sign in button is disabled with invalid value', await this.continueBtn.isClickable() === false)
        await this.emailInput.clearFieldValue()

    }

    async validateContent() {
        await this.emailLabel.waitForExist()
        await this.emailLabel.waitForDisplayed()
        await this.title.validateText(this.signInTitle)
        await this.subtitle.validateText(this.signInSubtitle)
        await this.emailLabel.validateText(this.emailLabelText)
        await this.continueBtn.validateText(this.continueText)
        await this.privacySection.validatePrivacyLinkIsNotDisplayed()
        await this.sharedAuthElements.validateFooter(true)
    }

    //Methods
    async navigateToSpanishVersion() {
        await browser.url(this.baseUrl + this.spanishBannerPath)
        await this.spanishBannerLabel.waitForExist()
        await this.spanishBannerLabel.waitForDisplayed()
    }

    async verifySpanishBannerRedirection() {
        await browser.waitForUrl(this.baseUrl + this.pagePath + this.spanishBannerByParam)
    }

    async verifySpanishBannerContent() {
        await this.spanishBannerLabel.validateText(this.spanishBannerContent)
        await this.spanishBannerLink.validateText(this.spanishBannerPhoneContent)
        await this.spanishBannerLink.validateHref('tel:+' + (this.spanishBannerPhoneContent).replace(/-/g, ''))
    }

    async verifySpanishBanner() {

        await this.verifySpanishBannerRedirection()
        await this.verifySpanishBannerContent()

        //Verifying close action
        await this.spanishBannerCloseBtn.click()
        await this.spanishBannerLabel.waitForDisplayed({ reverse: true })
    }

    async validateNotAMemberSection() {
        await this.notMemberContainer.waitForExist()
        await this.notMemberContainer.waitForDisplayed()

        await this.verifyNotAMember3_0()
    }

    async verifyNotAMember2_0() {
        await this.notMemberContainer.validateText(this.notAMemberContent.question)
        await this.notMemberContainer.validateText(this.notAMemberContent.subtext)
        await this.notMemberLink.validateText(this.notAMemberContent.linkText)
        await this.notMemberLink.validateHref(this.notAMemberContent.href)
    }

    async verifyNotAMember3_0() {
        await this.notMemberText3_0.validateText(this.notAMemberContent3_0.question)
        await this.notMemberLink3_0.validateHref(this.notAMemberContent3_0.href)
    }

    //Tracking methods
    async validateEHTrackingForPasswordLogin(email) {
        await this.validateTracking(this.getEhPasswordLoginTracking(email), true)
    }

    async validateEHTrackingForPage() {
        await this.waitForPageToDisplayed()
        await this.validateEHTrackingOnForm()
    }

    async validateEHTrackingOnForm() {
        await browser.pause(2000) //Interceptor is not recognizing click event. Looks like was not initialized

        //Verifying field click tracking
        await this.title.click()
        await this.emailInput.click()
        await this.title.click() // Doing again this action to fix some random issue where wdio is not recognizing the field input to trigger the event
        await this.emailInput.click()
        await this.validateTracking(this.ehInputFieldClickTracking)
    }

    async verifyUserLandsFromULogin() {
        await this.isDisplayed()
        let currentUrl = decodeURIComponent(await browser.getUrl())
        await browser.addStep('Verifying url comes from u/login page', currentUrl == this.uLoginRedirectionUrl)
    }

    //Tracking
    async getIdsFromTracking() {
        await this.isDisplayed()
        await this.emailInput.doubleClick()
        await this.title.click()
        await this.emailInput.doubleClick()
        return (await eventHorizonUtil.getTrackingEventByEvent(this.ehInputFieldClickTracking.event_name, true)).ids
    }

}

module.exports = SignInPage

