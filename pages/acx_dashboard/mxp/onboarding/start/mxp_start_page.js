/**
 * @author drodriguezFDR
 * @date 03-11-2024
*/

const Auth0PasswordPage = require('../../../../acx_auth/main/sign_in/password_step_page.js')
const SignInPage = require('../../../../acx_auth/main/sign_in/sign_in_page.js')
const PasswordlessPage = require('../../../../acx_auth/main/verify/passwordless_step_page.js')
const MXPCreateProfilePage = require('../create_profile/mxp_create_profile_page.js')
const AchieveMxpOnboardingBasePage = require('../mxp_onboarding_base_page.js')

class MXPStartSignUpPage extends AchieveMxpOnboardingBasePage {
    get pagePath() { return `${super.pagePath}/start` }
    get pageInfo() {
        return {
            title: this.mxpOnboardingTitle + this.titleSuffix
        }
    }

    // Selectors
    get emailInput() { return $('input[type=text], input[type=email]') }
    get continueBtn() { return $('button[type=button][class*= colorPrimary]') }

    get alreadyHaveAccountCopy() { return $('[class*=OnboardingEmail_bottom] > span') }
    get backToSigninBtn() { return $('[class*=OnboardingEmail_bottom] > a') }

    //Errors
    get errorMessage() { return $('p[class*=Mui-error]') }
    get invalidEmailText() { return 'Please enter a valid email' }

    async isDisplayed() {
        await this.emailInput.waitForDisplayed()
        await this.continueBtn.waitForDisplayed()
    }

    async fillFormAndSubmit(email) {
        await this.isDisplayed()
        this.logger.log(`Doing Sign up with email: ${email}`)
        await this.emailInput.setValue(email)
        await this.continueBtn.waitForClickable()
        await this.continueBtn.click()
    }

    async fillFormAndSubmitLandingIntoUniversalLogin(email) {
        await this.fillFormAndSubmit(email)
        return new Auth0PasswordPage(email)
    }

    async doSignUpAndContinueToCreateProfile(email) {
        await this.isDisplayed()
        await this.fillFormAndSubmit(email)
        return new MXPCreateProfilePage(email)
    }

    async doSignUpForExistingPasswordAccount(email) {
        await this.isDisplayed()
        await this.fillFormAndSubmit(email)
        return new Auth0PasswordPage(email)
    }

    async doSignUpForExistingPasswordlessAccount(email) {
        await this.isDisplayed()
        await this.fillFormAndSubmit(email)
        return new PasswordlessPage(email)
    }

    async goToSignIn() {
        await this.isDisplayed()
        await this.backToSigninBtn.click()
        return new SignInPage()
    }

    async validateExistingEmail(email) {
        await this.isDisplayed()
        this.logger.log('validateExistingEmail | Filling sign up with existing email: ' + email)
        const auth0PasswordPage = await this.fillFormAndSubmitLandingIntoUniversalLogin(email)

        await auth0PasswordPage.isDisplayed()
    }

    async validateInvalidEmail(email) {
        this.logger.log('Filling sign up with invalid email: ' + email)
        await this.fillFormAndSubmit(email)
        await this.errorMessage.waitForExist()
        await this.errorMessage.validateText(this.invalidEmailText)
    }
}

module.exports = MXPStartSignUpPage