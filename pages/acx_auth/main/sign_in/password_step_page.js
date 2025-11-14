/**
 * @author drodriguezFDR
 * @date 09-23-2022
*/
const AcxPublicHomePage = require('../../../dotcom/home/home_page.js')
const BasePage = require('../../acx_auth_base_page.js')
const DashboardHomePage = require('../../../acx_dashboard/homepage/dashboard_home_page.js')
const SecureAccountPage = require('../mfa/mfa_secure_account.js')
const VerifySmsAccountPage = require('../mfa/mfa_sms_verify_identity.js')
const SharedAuthElementsPage = require('../shared_components/shared_auth_elements.js')
const ResetPasswordPage = require('../reset_password/reset_password_page.js')
const SignUpPage = require('../sign_up/sign_up_page.js')

const urlData = require('../../../../data/url_data.js')
const utils = require('../../../../utils/utils.js')
const DashboardOffersPage = require('../../../acx_dashboard/member_dashboard/offers/offers_page.js')
const DashboardProductsPage = require('../../../acx_dashboard/member_dashboard/products/products_page.js')
const MXPOverviewPage = require('../../../acx_dashboard/mxp/dashboard/pages/overview_page/mxp_overview_page.js')
const MXPCreateProfilePage = require('../../../acx_dashboard/mxp/onboarding/create_profile/mxp_create_profile_page.js')
const MXPConfirmProfilePage = require('../../../acx_dashboard/mxp/onboarding/confirm_profile/mxp_confirm_profile_page.js')
const CheckEmailPage = require('../reset_password/check_email_page.js')
class Auth0PasswordPage extends BasePage {

    get pagePath() { return '/login' }
    get uLoginUrl() { return `https://login-achieve-${utils.getEnvFixed()}.ffngcp.com/` }

    get pageInfo() {
        return {
            title: `Login-password ${super.titleStructure}`
        }
    }

    constructor(email) {
        super()
        this.email = email
        this.sharedAuthElements = new SharedAuthElementsPage()
    }

    //Locators
    get backLink() { return $('#back-to-signin-link, header > a') }
    get title() { return $('header > h1') }
    get subtitle() { return $('section header p') }
    get emailLabel() { return $('label[for=username]') }
    get oldEmailInput() { return $('#username') }
    get emailInput() { return $('#username, span[class*=ulp-authenticator-selector-text]') }
    get passwordLabel() { return $('label[for=password]') }
    get passwordInput() { return $('#password, input[name=password]') }
    get togglePasswordShowHideBtn() { return $('button[data-action=toggle]') }
    get resetPasswordBtn() { return $('//*[contains(text(), "Forgot your password?")]') }
    get continueBtn() { return $('button[type=submit][data-action-button-primary=true]') } //Required data-testid. Broken for auth0 update.
    get invalidCredentials() { return $('#error-element-password') }
    get signUp() { return $(`//p[contains(.,"${this.signUpLabelContent}")]`) } //Required data-testid
    get signUpLink() { return $(`//p[contains(.,"${this.signUpLabelContent}")]/a`) } //Required data-testid

    getPrivacyStatement() { return '.privacy-message' }
    get privacyStatement() { return $(`${this.getPrivacyStatement()} span`) }
    get privacyStatementLink() { return $(`${this.getPrivacyStatement()} a`) }

    //Content
    get titleText() { return 'Sign in' }
    get subtitleText() { return 'Use your Achieve account to sign in.' }
    get emailLabelText() { return 'Enter your email' }
    get passLabelText() { return 'Enter your password' }
    get forgotPassText() { return 'Forgot your password?' }
    get continueBtnText() { return 'Continue' }
    get privacyStatementText() { return 'We\'re committed to protecting your privacy.' }
    get privacyStatementHref() { return `${urlData.brand.achieve['prod']}policies#Privacy-Policy` }
    get privacyStatementLinkText() { return 'Learn more' }
    get backToSignInContent() { return { text: 'Back to Sign in page', href: 'https://www.achieve.com' } }
    get signUpLabelContent() { return 'New to Achieve?' }
    get signUpLinkContent() { return 'Sign up' }

    //Error message
    get invalidCredentialsMessage() { return 'Email or password isn’t correct. Try again.' }

    //Methods
    async setEmail(newEmail) {
        this.email = newEmail
    }

    async isDisplayed() {
        await this.emailInput.waitForExist()
        await this.emailInput.waitForDisplayed()
        await this.passwordInput.waitForDisplayed()
    }

    async waitForPageToNotBeDisplayed() {
        await this.emailInput.waitForExist({ reverse: true })
        await this.passwordInput.waitForExist({ reverse: true })
    }

    async fillSignInForm(password) {
        await this.switchToWebView()
        await browser.waitForUrl(this.pagePath)
        await this.isDisplayed()
        await this.emailInput.waitForDisplayed()
        if (await this.oldEmailInput.isExisting()) {
            await this.emailInput.validateAttribute('value', this.email) // PRD
        } else {
            await this.emailInput.validateText(this.email)
        }

        await this.passwordInput.waitForDisplayed()
        this.logger.log(`Entering password ${password}`)
        await this.passwordInput.setValue(password)
        await this.continueBtn.waitForEnabled()
        await this.continueBtn.jsClick()
    }

    async doSignInAndGoToDashboard(password) {
        await this.fillSignInForm(password)
        return new DashboardHomePage(this.email)
    }

    async doSignInAndGoToProducts(password) {
        await this.fillSignInForm(password)
        return new DashboardProductsPage(this.email)
    }

    async doSignInAndGoToMXPDashboard(password) {
        await this.fillSignInForm(password)
        return new MXPOverviewPage(this.email)
    }

    async doSignInAndGoToMXPCreateProfile(password) {
        await this.fillSignInForm(password)
        return new MXPCreateProfilePage(this.email)
    }

    async doSignInAndGoToMXPConfirmProfile(password) {
        await this.fillSignInForm(password)
        return new MXPConfirmProfilePage(this.email)
    }

    async doSignInAndGoToCheckEmail(password) {
        await this.fillSignInForm(password)
        return new CheckEmailPage(this.email)
    }

    async doSignInAndGoToProductsUsingSanityCheck(password, handleSanityTrickyUsers = false, overrideToOffers = false) { //Sanity tricky users are going to offersPage with customer header
        await this.fillSignInForm(password)
        if ((handleSanityTrickyUsers && utils.getEnvFixed() == 'prod') || overrideToOffers) {
            const PXPReverificationPage = require('../../../external_sites/growth/pxp_reverification_page.js')
            return new PXPReverificationPage(this.email)
        } else {
            return new DashboardProductsPage(this.email)
        }
    }

    async doSignInAndGoToOffers(password) {
        await this.fillSignInForm(password)
        return new DashboardOffersPage(this.email)
    }

    async doSignInAndGoToPXPReverification(password) {
        await this.fillSignInForm(password)
        const PXPReverificationPage = require('../../../external_sites/growth/pxp_reverification_page.js')

        return new PXPReverificationPage()
    }

    async doSignInAndGoToPXPReview(password) {
        await this.fillSignInForm(password)
        const PXPReviewInformationPage = require('../../../external_sites/growth/pxp_review_information_page.js')

        return new PXPReviewInformationPage()
    }

    async doSignInAndGoToPXPEligibility(password) {
        await this.fillSignInForm(password)
        const PXPElibilityPage = require('../../../external_sites/growth/mp_landing_page.js')

        return new PXPElibilityPage()
    }

    async doSignInAndGoToPXPExperimental(password) {
        await this.fillSignInForm(password)
        const PXPExperimentalPage = require('../../../external_sites/growth/mp_experimental_page.js')

        return new PXPExperimentalPage()
    }

    async doSignInAndGoToNextStep(password) {
        await this.fillSignInForm(password)
        //This step will not return a new instance. It's a dynamic method to be used for any app. Will be handled by each team
    }

    async doSignInAndGoToSecureStep(password) {
        await this.fillSignInForm(password)
        return new SecureAccountPage()
    }

    async doSignInAndGoToVerifyStep(password) {
        await this.fillSignInForm(password)
        return new VerifySmsAccountPage(this.email)
    }

    async doSignInAndGoToMultipleScenarioStep(password) {
        const dashboardPage = new DashboardHomePage()
        const verifySmsAccountPage = new VerifySmsAccountPage()
        await this.fillSignInForm(password)
        //Waiting redirection        
        await browser.waitUntil(async () => {
            return ((await browser.getUrl()).includes(dashboardPage.pagePath)) || ((await browser.getUrl()).includes(verifySmsAccountPage.pagePath))
        })

        return (await browser.getUrl()).includes(dashboardPage.pagePath) ? dashboardPage : verifySmsAccountPage
    }

    async validateWrongPasswordMessage() {
        await this.passwordInput.setValue('qwerty11!')
        await this.continueBtn.waitForEnabled()
        await this.continueBtn.click()
        await this.invalidCredentials.waitForDisplayed()
        await this.invalidCredentials.validateText(this.invalidCredentialsMessage)
    }

    async goToResetPasswordPage() {
        this.logger.log('goToResetPasswordPage | Clicking on reset password')
        await this.resetPasswordBtn.waitForDisplayed()
        await this.resetPasswordBtn.waitForClickable()
        let userEmail = await (await this.emailInput).getValue()
        // Temp fix until we release the new auth0 version
        if (userEmail == null) {
            userEmail = await this.emailInput.getText()
        }
        await this.resetPasswordBtn.click()

        return new ResetPasswordPage(userEmail)
    }

    async validateContent() {
        await this.passwordLabel.waitForExist()
        await this.backLink.waitForExist()
        await this.backLink.waitForDisplayed()
        await this.title.validateText(this.titleText)
        await this.subtitle.validateText(this.subtitleText)
        await this.passwordLabel.validateText(this.passLabelText)
        await this.resetPasswordBtn.validateText(this.forgotPassText)
        await this.continueBtn.validateText(this.continueBtnText)
        await this.sharedAuthElements.validateFooter(false)
        //Sign Up not displayed
        await this.signUp.waitForDisplayed({ reverse: true })
    }

    async verifyBackLink() {
        await this.backLink.waitForClickable()
        await this.backLink.click()
        //Return is not required for this method. /signin Page was instanced previously
    }

    async verifyBackToAchieve() {
        await this.sharedAuthElements.validateBackToAchieveContent()
        await this.sharedAuthElements.backToAchieve.click()
        return new AcxPublicHomePage()
    }

    async verifySignUpLinkIsHidden() {
        await this.isDisplayed()
        await this.signUp.waitForExist({ reverse: true })
    }

    async goToSignUp() {
        await this.signUp.waitForExist()
        await this.signUp.waitForDisplayed()
        await this.signUpLink.click()
        return new SignUpPage()
    }

    async getCurrentUrl() {
        await this.isDisplayed()
        return await browser.getUrl()
    }
}

module.exports = Auth0PasswordPage