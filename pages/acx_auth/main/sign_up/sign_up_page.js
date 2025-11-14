/**
 * @author drodriguezFDR
 * @date 02-02-2023
*/
const BasePage = require('../../acx_auth_base_page.js')
const PrivacySectionPage = require('../shared_components/shared_auth_elements.js')

const DashboardOffersPage = require('../../../acx_dashboard/member_dashboard/offers/offers_page.js')
const MXPCreateProfilePage = require('../../../acx_dashboard/mxp/onboarding/create_profile/mxp_create_profile_page.js')
const SignInPage = require('../sign_in/sign_in_page.js')

class SignUpPage extends BasePage {
    get pagePath() { return '/signin' }

    constructor(email) {
        super()
        this.email = email
        this.privacySection = new PrivacySectionPage()
    }

    //Locators
    get title() { return $('header h1') }
    get subtitle() { return $('header div > p') }

    get emailLabel() { return $('label[for=email]') }
    get emailInput() { return $(`#${this.emailLocator}`) }
    get passwordLabel() { return $('label[for=password]') }
    get passwordInput() { return $('#password') }
    get createAccountBtn() { return $('button[type=submit]') }
    get alreadyHaveAccount() { return $(`//p[contains(.,"${this.alreadyHaveAccountText}")]`) }
    get alreadyHaveAccountLink() { return $(`//p[contains(.,"${this.alreadyHaveAccountText}")]/a`) }

    get backLink() { return $('#back-to-signin-link') }
    get signUp() { return $(`//p[contains(.,"${this.signUpLabelContent}")]`) } //Required data-testid
    get signUpLink() { return $(`//p[contains(.,"${this.signUpLabelContent}")]/a`) } //Required data-testid
    get signInLink() { return $('[class*=_alternate-action] a') }
    get emailLocator() { return 'email' }

    get termsAndConditionContainer() { return $('form > div:nth-child(3)') }
    get termsAndConditionLinks() { return $$('form > div:nth-child(3) > a') }

    //Site content
    get signUpTitle() { return 'Sign up' }
    get signUpSubtitle() { return 'One account connects you to everything Achieve.' }
    get emailLabelText() { return 'Enter your email' }
    get passwordLabelText() { return 'Enter your password' }
    get submitBtnText() { return 'Continue' }
    get alreadyHaveAccountText() { return 'Already have an account?' }
    get alreadyHaveAccountLinkText() { return 'Sign in' }
    get termsAndConditionLinksContent() {
        return [
            {
                text: 'Privacy Policy',
                link: '/policies#Privacy-Policy'
            },
            {
                text: 'Privacy Notice',
                link: 'assets/Achieve_Enterprise_Privacy_Notice',
                assetFile: 'Achieve_Enterprise_Privacy_Notice_5.2023.pdf'
            },
            {
                text: 'Terms of Use',
                link: '/policies#Terms-Of-Use'
            },
        ]
    }

    //Error messages
    get wrongEmailText() { return 'We don\'t recognize this email. Please try again. Use the same email associated with your dashboard, offers or in progress application.' }
    get invalidEmailText() { return 'Email is not valid.' }
    get existingEmailText() { return 'Something went wrong.' }

    //Error messages locators
    get errorMessage() { return $('#error-element-email') }
    get existingEmailAlert() { return $('[id="prompt-alert"]') }
    get existingEmailAlertText() { return $('[id="prompt-alert"] p') }

    //Methods
    async isDisplayed() {
        await this.emailInput.waitForExist()
        await this.emailInput.waitForDisplayed()
    }

    async fillSignUpForm(email, password) {
        await this.emailInput.setValue(email)
        if (password != null) await this.passwordInput.setValue(password)
    }

    async fillSignUpFormChangingPrefilledEmail(email, password) {
        //Email update is prefilled and blocked for signUp. Should be updated by console/js
        await browser.execute(`document.getElementById('${this.emailLocator}').setAttribute('value', '${email}')`)
        await this.passwordInput.setValue(password)
    }

    async doSignUpProcess(email, password = null) {
        await this.switchToWebView()
        this.logger.log('Doing sign up. New user with email: ' + email + ', and password: ' + password)
        await this.isDisplayed()
        await this.fillSignUpForm(email, password)
        await this.createAccountBtn.waitForClickable()
        await this.createAccountBtn.click()
    }

    async doAchieveSignUpAndContinue(email, password) {
        await this.doSignUpProcess(email, password)
        return new DashboardOffersPage()
    }

    async doMXPSignUpAndContinue(email, password) {
        await this.doSignUpProcess(email, password)
        return new MXPCreateProfilePage(email)
    }

    async validateInvalidEmail(email, password) {
        this.logger.log('Filling sign up with invalid email: ' + email)
        await this.doSignUpProcess(email, password)
        await this.errorMessage.waitForExist()
        await this.errorMessage.validateText(this.invalidEmailText)
    }

    async validateExistingEmail(email, password = null) {
        this.logger.log('Filling sign up with existing email: ' + email)
        await this.doSignUpProcess(email, password)

        await browser.addStep('Validating Existing Email Alert Appears', await (await this.existingEmailAlert).isExisting())
        await this.existingEmailAlert.validateText(this.existingEmailText)
    }

    async validateContent() {
        await this.isDisplayed()
        await this.title.validateText(this.signUpTitle)
        await this.subtitle.validateText(this.signUpSubtitle)
        await this.emailLabel.validateText(this.emailLabelText)
        await this.passwordLabel.validateText(this.passwordLabelText)
        await this.createAccountBtn.validateText(this.submitBtnText)

        //Already have an account?
        await this.alreadyHaveAccount.validateText(this.alreadyHaveAccountText)
        await this.alreadyHaveAccountLink.validateText(this.alreadyHaveAccountLinkText)

        //Terms and condition
        await this.validateTermsAndConditionContent()
    }

    async validateTermsAndConditionContent() {
        for (const [index, elem] of (await this.termsAndConditionLinks).entries()) {
            //Verifying title
            this.logger.log(this.baseUrlWithoutSlash + this.termsAndConditionLinksContent[index].link)
            await elem.validateText(this.termsAndConditionLinksContent[index].text)
            if (index !== 1) {
                await elem.validateHref(this.baseUrlWithoutSlash + this.termsAndConditionLinksContent[index].link)
            } else {
                //Prod hardcoded version for Privacy Notice
                await elem.validateHref(this.baseProdUrl + this.termsAndConditionLinksContent[index].link)
            }
        }
    }

    async validateTermsAndConditionLinksRedirection() {
        for (const [index, elem] of (await this.termsAndConditionLinks).entries()) {
            await elem.jsClick()
            await this.waitForBrowserTabs(2)
            //Verifying policy link
            if (this.termsAndConditionLinksContent[index].link.includes('assets')) {
                await browser.switchWindow(this.termsAndConditionLinksContent[index].assetFile)
                await browser.addStep('Verifying if asset was opened', (await browser.getUrl()).includes(this.termsAndConditionLinksContent[index].assetFile))
            } else {
                await browser.switchWindow(this.termsAndConditionLinksContent[index].link)
                await browser.waitForUrl(this.baseUrlWithoutSlash + this.termsAndConditionLinksContent[index].link)
            }
            //Closing tab
            await browser.closeWindow()
            await this.waitForBrowserTabs(1)
            await this.goToBrowserTab(0)
        }
    }

    async goToSignIn() {
        await this.isDisplayed()
        await this.signInLink.click()
        return new SignInPage()
    }

    async goBack() {
        await this.isDisplayed()
        await this.backLink.click()
        //Will not return a new instead because previous link must be already instanced
    }

    async verifyBackIsNotDisplayed() {
        await this.isDisplayed()
        await this.backLink.waitForDisplayed({ reverse: true })
    }
}

module.exports = SignUpPage