/**
 * @author mhuang
 * @date 03-11-2024
*/

const sharedDashboardData = require('../../../../../data/acx_dashboard/shared_dashboard_data')
const utils = require('../../../../../utils/utils')
const EmailVerifyAccountPage = require('../../../../acx_auth/main/shared_components/email_templates/verify_account_template')
const AchieveMxpBasePage = require('../../acx_mxp_base_page')
const MXPAdditionalInfoPage = require('../kba/mxp_additional_info_page')
const MXPCantVerifyAtThisTimePage = require('../shared_pages/mxp_cant_verify_at_this_time_page')
const MXPVerifyProfile = require('../verify_profile/mxp_verify_profile_page.js')

class MXPCreateProfilePage extends AchieveMxpBasePage {
    get pagePath() { return `${super.pagePath}/onboarding/create-profile` }
    get pageInfo() {
        return {
            title: this.mxpOnboardingTitle + this.titleSuffix
        }
    }

    constructor(email) {
        super()
        this.email = email
        this.verifyAccountEmailTemplate = new EmailVerifyAccountPage(email)
    }

    // Selectors
    get createProfileContainer() { return $('[class*="CreateProfile_grid-item"]') }
    get header() { return $('[data-testid=header]') }
    get subheader() { return $('[data-testid=subheader]') }
    get headerCopy() { return $('[data-testid=header-copy]') }
    get creditScoreCopy() { return $('[data-testid=credit-score-copy]') }
    get consentCopy() { return $('[data-testid=consent]') }
    get consentLink() { return $('[data-testid=consent] > a') }

    get phoneNumberInputField() { return $('[class*="PhoneNumberInput_phone-input"] > input') }
    get phoneNumberLabel() { return $('label[class*="PhoneNumberInput_phone-input"] > span') }
    get dateOfBirthInputField() { return $('[class*="DOBInput_input-field"] input') }
    get dateOfBirthLabel() { return $('[class*="DOBInput_input-field"] > span') }
    get legalText() { return $('form > :nth-child(3) > span') }
    get continueButton() { return $('form button') }
    get continueButtonText() { return $('form button span') }
    get errorText() { return $('p[class*="Mui-error"]') }

    // Text
    get headerText() { return 'See your debts' }
    get subheaderText() { return 'in one place' }
    get headerCopyText() { return 'We\'ll text you a one-time verification code to make sure you\'re really you, so please use your mobile phone number.' }
    get creditScoreCopyText() { return 'Your credit score will not be impacted.' }
    get phoneNumberLabelText() { return 'Phone Number' }
    get dateOfBirthLabelText() { return 'Date of Birth' }
    get invalidPhoneNumberText() { return 'Please enter a valid mobile phone number.' }
    get consentText() {
        return 'By selecting "Continue", you agree to the Spinwheel End User Agreement. Further, you are providing "written instructions" to '
            + `Spinwheel Solutions, Inc., Achieve.com, Achieve Personal Loans, Achieve Loans, and ${sharedDashboardData.getBrandDisclosureGlossary().longTitle} authorizing each to obtain your credit profile `
            + 'from any consumer reporting agency.'
    }
    get consentLinkUrl() { return 'https://legal.spinwheel.io/end-user-terms-of-service/' }
    get consentLinkText() { return 'Spinwheel End User Agreement' }

    get dobUnder18ErrorText() { return 'You must be 18 or older' }

    async isDisplayed() {
        await this.phoneNumberInputField.waitForExist({ timeout: 15000 })
        await this.phoneNumberInputField.waitForDisplayed({ timeout: 15000 })
    }

    async validateInvalidPhoneNumber(phoneNumber) {
        await this.fillCreateProfileForm(phoneNumber, '10291998')
        await browser.addStep('Verify error message is displayed', await this.errorText.isDisplayed())
        await this.errorText.validateText(this.invalidPhoneNumberText)
        await browser.addStep('Verify continue button is disabled', await this.checkIfButtonIsDisabled(this.continueButton))
    }

    async validateInvalidChars() {
        await this.fillCreateProfileForm('!@#$%^&*()', '!@#$%^&*()')
        await browser.addStep('Verify phone number field does not have invalid chars', await this.phoneNumberInputField.getText() === '')
        await browser.addStep('Verify dob field does not have invalid chars', await this.dateOfBirthInputField.getText() === '')
    }

    async validateDOBUnder18(dateOfBirth, phoneNumber) {
        await this.fillCreateProfileForm(phoneNumber, dateOfBirth)

        // TODO: This is a placeholder. Need to update this when DEVs fix the bug with no error message
        await browser.addStep('Verify error message is displayed', await this.errorText.isDisplayed())
        await this.errorText.validateText(this.dobUnder18ErrorText)
        await browser.addStep('Verify continue button is disabled', await this.checkIfButtonIsDisabled(this.continueButton))
    }

    async fillCreateProfileForm(phoneNumber, dateOfBirth) {
        let formattedDate = utils.formatApiDateToUSformat(dateOfBirth, '')

        await this.isDisplayed()
        this.logger.log('Filling out create profile form with phone number: ', phoneNumber)
        this.logger.log('Filling out create profile form with date of  birth: ', formattedDate)
        await this.phoneNumberInputField.setValue(phoneNumber)
        await this.dateOfBirthInputField.click()
        await browser.keys(Array.from(formattedDate))
        // Pause needed to wait for continue button to be clickable. Even if using waitForClickable, it still fails and registers button as clickable when disabled
        await browser.pause(1000)
    }

    async fillFormAndContinue(phoneNumber, dateOfBirth) {
        await this.fillCreateProfileForm(phoneNumber, dateOfBirth)
        await this.continueButton.waitForEnabled({ timeout: 8000 })
        await this.continueButton.click()
    }

    async fillCreateProfileFormAndContinue(phoneNumber, dateOfBirth) {
        await this.fillFormAndContinue(phoneNumber, dateOfBirth)
        return new MXPVerifyProfile(this.email, phoneNumber)
    }

    async fillCreateProfileFormAndContinueToAdditionalInfo(phoneNumber, dateOfBirth) {
        await this.fillFormAndContinue(phoneNumber, dateOfBirth)
        return new MXPAdditionalInfoPage()
    }

    async submitPrefilledForm() {
        await this.isDisplayed()
        await this.continueButton.waitForClickable()
        await this.continueButton.click()
    }

    async fillCreateProfileFormAndContinueToCantVerifyPage(phoneNumber, dateOfBirth) {
        await this.isDisplayed()
        await this.fillCreateProfileForm(phoneNumber, dateOfBirth)
        await this.continueButton.waitForEnabled({ timeout: 8000 })
        await this.continueButton.click()
        return new MXPCantVerifyAtThisTimePage(this.email)
    }

    async validatePageContent() {
        await this.isDisplayed()
        await this.header.validateText(this.headerText)
        await this.subheader.validateText(this.subheaderText)
        await this.headerCopy.validateText(this.headerCopyText)
        await this.creditScoreCopy.validateText(this.creditScoreCopyText)
        //Consent validation
        await this.consentCopy.validateText(this.consentText)
        await this.consentLink.validateText(this.consentLinkText)
        await this.consentLink.validateHref(this.consentLinkUrl)
    }
}

module.exports = MXPCreateProfilePage