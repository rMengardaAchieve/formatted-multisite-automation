/**
 * @author drodriguez
 * @date 06-14-2024
*/

const utils = require('../../../../../utils/utils')
const AchieveMxpBasePage = require('../../acx_mxp_base_page')
const MXPCantVerifyAtThisTimePage = require('../shared_pages/mxp_cant_verify_at_this_time_page')
const MXPKbaVerifyPage = require('./mxp_kba_verify_page')
const { personalInfo } = require('../../../../../data/acx_dashboard/achieve/mxp/mxp_mocked_users.js').getSpinwheelKBAProfile()

class MXPAdditionalInfoPage extends AchieveMxpBasePage {
    get pagePath() { return `${super.pagePath}/onboarding/additional-info` }
    get pageInfo() {
        return {
            title: 'MXP' + this.titleSuffix
        }
    }

    // Selectors
    get title() { return $('h1') }
    get titleGreen() { return $('h1 > span') }
    get subtitleCopy() { return $('[class*=copy-spacing] > span') }

    get firstnameInput() { return $('input[name=firstName]') }
    get lastnameInput() { return $('input[name=lastName]') }
    get phoneInput() { return $('[class*=PhoneNumberInput] > input') }
    get dobInput() { return $('[class*=DOBInput] > input') }
    get ssnInput() { return $('[class*=SSNInput] > input') }
    get street1Input() { return $('input[name=address_line1]') }
    get street2Input() { return $('input[name=address_line2]') }
    get cityInput() { return $('input[name=city]') }
    get zipInput() { return $('input[name=zip]') }
    get addressStateInput() { return $('#mui-component-select-state') }
    get continueBtn() { return $('button[type=button][class*=Primary]') }

    get verifyErrorTitle() { return $('[class*=AdditionalInfo_error-message-prompt] > div > span') }
    get verifyErrorDesc() { return $('[class*=AdditionalInfo_error-message-prompt] > div > div > span') }

    // Text
    get spinWheelCopy() { return 'Sit tight, we\'re getting your info to help us create your offer.' }
    get verifyErrorTitleCopy() { return 'We couldn\'t verify your identity' }
    get verifyErrorDescCopy() { return 'Please make sure everything was entered correctly and try again.' }

    async isDisplayed() {
        this.logger.log('isDisplayed | Verifying KBA Additional info is visible')
        await browser.waitForUrl(this.pagePath)
        await this.title.waitForDisplayed({ timeout: 10000 })
        await this.subtitleCopy.waitForDisplayed()
    }

    async fillAdditionalInfoForm(pi) {
        //Personal Information
        await this.firstnameInput.setValue(pi.firstname)
        await this.lastnameInput.setValue(pi.lastname)
        await this.phoneInput.setValue(pi.phone)
        await this.dobInput.setValue(utils.formatApiDateToUSformat(pi.dob, ''))
        await this.ssnInput.setValue(pi.ssn)

        //Address
        await this.street1Input.setValue(pi.address.street1)
        await this.street2Input.setValue(pi.address.street2)
        await this.cityInput.setValue(pi.address.city)
        await this.selectState(this.addressStateInput, pi.address.state)
        await this.zipInput.setValue(pi.address.zip)
    }

    async fillFormAndContinue(pi) {
        await this.fillAdditionalInfoForm(pi)
        await this.continueBtn.waitForClickable()
        await this.continueBtn.click()
    }

    async fillFormAndContinueToKBAVerify(pi = personalInfo) {
        await this.isDisplayed()
        await this.fillFormAndContinue(pi)
        return new MXPKbaVerifyPage()
    }

    async fillFormAndVerifySpinwheelError(pi = personalInfo) {
        await this.isDisplayed()
        await this.fillFormAndContinue(pi)
        await this.verifyErrorTitle.waitForDisplayed()
        await this.verifyErrorTitle.validateText(this.verifyErrorTitleCopy)
        await this.verifyErrorDesc.validateText(this.verifyErrorDescCopy)
    }

    async fillFormAndGoToCantVerifyAtThisTime(pi = personalInfo) {
        await this.isDisplayed()
        await this.fillFormAndContinue(pi)
        return new MXPCantVerifyAtThisTimePage()
    }

    async fillFormAndGoToCreateProfile(pi = personalInfo) {
        await this.isDisplayed()
        await this.fillFormAndContinue(pi)
        //User should go to Confirm profile but seeing is a mock we cannot get a profile there, then will be redirected to Create Profile page
        //Create Profile is already instanced
    }

    async submitPrefilledForm() {
        await this.isDisplayed()
        await this.continueBtn.waitForClickable()
        await this.continueBtn.click()
    }

}

module.exports = MXPAdditionalInfoPage