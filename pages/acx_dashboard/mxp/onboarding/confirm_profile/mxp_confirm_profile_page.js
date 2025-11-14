/**
 * @author mhuang
 * @date 03-11-2024
*/

const utils = require('../../../../../utils/utils')
const AchieveMxpBasePage = require('../../acx_mxp_base_page')
const MXPOverviewPage = require('../../dashboard/pages/overview_page/mxp_overview_page')
class MXPConfirmProfilePage extends AchieveMxpBasePage {
    get pagePath() { return `${super.pagePath}/onboarding/confirm-profile` }
    get pageInfo() {
        return {
            title: this.mxpOnboardingTitle + this.titleSuffix
        }
    }

    constructor(email) {
        super()
        this.email = email
    }

    // Selectors
    get confirmProfileContainer() { return $('[class*="ConfirmProfile_card"]') }
    get title() { return $('[data-testid=header]') }
    get subtitle() { return $('[data-testid=subheader]') }
    get headerCopy() { return $('[data-testid=header-copy]') }

    get rowLabelsTexts() { return $$('div[class*="ConfirmProfile_grid-item-row"] div[class*="label-button-row"] > span') }
    get rowLabelEditButtons() { return $$('div[class*="ConfirmProfile_grid-item-row"] div[class*="label-button-row"] button') }

    //Disclaimers
    get checkbox() { return $('input[type="checkbox"]') }
    get consentCopy() { return $('[data-testid=consent-copy]') }
    get disclaimerItems() { return $$('[data-testid=disclosure-container] [data-testid=disclosure-item]') }
    get continueButton() { return $('[class*="ConfirmProfile_grid-item-button"] button') }

    //Form inputs
    get firstNameInput() { return $('input[name="first_name"]') }
    get firstNameEdit() { return $('//div[contains(.,"First name") and contains(@class,"label-button")]//button') }
    get lastNameInput() { return $('input[name="last_name"]') }
    get lastNameEdit() { return $('//div[contains(.,"Last name") and contains(@class,"label-button")]//button') }
    get addressLine1Input() { return $('input[name="address_line1"]') }
    get addressLine1Edit() { return $('//div[contains(.,"Street address") and contains(@class,"label-button")]//button') }
    get addressLine2Input() { return $('input[name="address_line2"]') }
    get addressCityInput() { return $('input[name="city"]') }
    get addressStateInput() { return $('#mui-component-select-state') }
    getStateElement(state) { return $(`li[data-value=${state}]`) }
    get addressZipInput() { return $('input[name="zip"]') }
    get phoneInput() { return $('div[class*=PhoneNumberInput] > input') }
    get phoneEdit() { return $('//div[contains(.,"Phone number") and contains(@class,"editable")]//button') }
    get dobInput() { return $('div[class*=DOBInput] > input') }
    get dobEdit() { return $('//div[contains(.,"Date of birth") and contains(@class,"editable")]//button') }

    get addressSuggestionContainer() { return $('div[class*=pac-container]:last-of-type') }

    get formInputsArray() {
        return [
            {
                firstNameInput: this.firstNameInput,
            },
            {
                lastNameInput: this.lastNameInput,
            },
            {
                addressLine1: this.addressLine1Input,
                addressLine2: this.addressLine2Input,
                addressCity: this.addressCityInput,
                addressState: this.addressStateInput,
                addressZip: this.addressZipInput
            }
        ]
    }

    // Text
    get titleText() { return 'One last step' }
    get subtitleText() { return 'to your debt checkup' }
    get headerCopyText() { return 'Does everything look good? You\'re close to accessing your debts, free credit score, and insights all in one place.' }
    get consentText() { return 'By checking this box, you agree to receive calls and texts and to have your credit report obtained in the manner explained below. This won\'t affect your credit score, and only you will see this on your credit report.' }
    get consentItemsText() {
        return {
            achieve: [
                'You consent to receive text messages, including marketing and account notifications, from Achieve Resolution at any mobile telephone number you ' +
                'provide. Message and data rates may apply. Consent is not a condition for purchase. Reply HELP to (602) 362-4728 for help. Reply STOP to cancel. If you ' +
                'choose not to consent, you may call us at (833) 598-0058 to continue your inquiry. Your SMS opt-in will not be shared with third parties for marketing ' +
                'purposes. Terms and Privacy Policy.',
                'You consent to receive calls, including marketing and promotional messages from Achieve Personal Loans, Achieve Loans, Achieve Resolution, Achieve.com and/or ' +
                'Service Providers, including through the use of an automatic telephone dialing system or an artificial or prerecorded voice, at any telephone number you provide. ' +
                'Consent is not a condition for purchase. If you choose not to consent, you may call us at (833) 598-0058 to continue your inquiry.',
                'You are providing "written instructions" to Achieve Resolution to obtain one or more consumer credit reports or other information from a credit reporting agency to ' +
                'determine your eligibility for a debt resolution program.'
            ],
            fdr: [
                'I consent to receive text messages, including marketing and account notifications, from Freedom Debt Relief at any mobile telephone number I provide. Message and ' +
                'data rates may apply. Consent is not a condition for purchase. Reply HELP to 520-839-1402 for help. Reply STOP to cancel. If you choose not to consent, you may ' +
                'call us at 800-487-5303 to continue your inquiry. Your SMS opt-in will not be shared with third parties for marketing purposes. Terms and Privacy Policy',
                'I consent to receive calls, including marketing and promotional messages, from Freedom Debt Relief and/or Service Providers, including through the use of an ' +
                'automatic telephone dialing system or an artificial or prerecorded voice, at any telephone number I provide.,',
                'You understand that by selecting the “Continue” button above, you are providing written instructions to Freedom Debt Relief (FDR) under the Fair Credit Reporting ' +
                'Act authorizing FDR to obtain information from your personal credit report or other information from Experian solely for debt settlement and fraud prevention purposes.'
            ]
        }

    }

    async isDisplayed() {
        await this.confirmProfileContainer.waitForExist({ timeout: 60000 })
        await this.confirmProfileContainer.waitForDisplayed({ timeout: 60000 })
    }

    async selectState(expectedState) {
        await this.addressStateInput.click()
        await this.getStateElement(expectedState)
        await this.getStateElement(expectedState).click()
    }

    /**
     * 
     * @param {*} editElem 
     * @param {*} elem 
     * @param {*} value Expected format: MM/DD/YYYY 
     */
    async enterDob(editElem, elem, value) {
        if (editElem != null) { await editElem.click() }
        let formattedDob = value.replaceAll('/', ' / ')
        await elem.waitForDisplayed()
        await elem.clearFieldValue()
        await elem.addValue(formattedDob)
    }

    async updateFormIfRequired(pi = { firstname: null, lastname: null, street: null, city: null, state: null, zip: null, phone: null, dob: null }) {
        await this.isDisplayed()
        this.logger.log(`updateFormIfRequired | Updating confirm - profile fields if required.Profile: ${JSON.stringify(pi)} `)
        await browser.pause(1000) //Sometimes edit click is not working because we are still in loading time
        if (pi.firstname != null) await this.updateField(this.firstNameEdit, this.firstNameInput, pi.firstname)
        if (pi.lastname != null) await this.updateField(this.lastNameEdit, this.lastNameInput, pi.lastname)
        if (pi.street != null) {
            await this.updateField(this.addressLine1Edit, this.addressLine1Input, pi.street)
            await this.addressSuggestionContainer.waitForDisplayed()
            await browser.keys(['Escape'])
            await this.addressSuggestionContainer.waitForDisplayed({ reverse: true })
        }
        if (pi.city != null) await this.updateField(null, this.addressCityInput, pi.city)
        if (pi.state != null) await this.selectState(pi.state)
        if (pi.zip != null) await this.updateField(null, this.addressZipInput, pi.zip)
        if (pi.phone != null) {
            pi.phone = pi.phone.replace('+1', '')
            await this.updateField(this.phoneEdit, this.phoneInput, pi.phone)
        }
        if (pi.dob != null) await this.enterDob(this.dobEdit, this.dobInput, pi.dob)
    }

    async fillFormAndContinue(pi = { firstname: null, lastname: null, street: null, city: null, state: null, zip: null, phone: null, dob: null }) {
        await this.isDisplayed()
        await this.updateFormIfRequired(pi)
        await this.clickTermsAndConditionsCheckbox()
        await this.continueButton.click()
        return new MXPOverviewPage()
    }

    async clickTermsAndConditionsCheckbox() {
        this.logger.log('Clicking the checkbox')
        await this.checkbox.click()
        await browser.waitUntil(async () => { return (await this.checkIfButtonIsDisabled(this.continueButton)) === false }, { timeout: 5000, timeoutMsg: 'Expected Continue button to be enabled' })
    }

    async validateEditFunctionality() {
        const editButtons = await this.rowLabelEditButtons

        // We go to the first 3 edit buttons because the last two are not editable in PROD
        for (let i = 0; i < 3; i++) {
            await editButtons[i].click()
            await browser.pause(1000) // Account for animation
            const currentInputObj = this.formInputsArray[i]
            for (const key of Object.keys(currentInputObj)) {
                await currentInputObj[key].scrollIntoView()
                await browser.addStep('Verify input field is existing', await currentInputObj[key].isExisting())
            }
        }
    }

    async validateContent() {
        await this.isDisplayed()
        await this.title.validateText(this.titleText)
        await this.subtitle.validateText(this.subtitleText)
        await this.headerCopy.validateText(this.headerCopyText)
        await this.consentCopy.validateText(this.consentText)
        for (const [index, elem] of await this.disclaimerItems.entries()) {
            await elem.validateText(this.consentItemsText[utils.getBrandConfig()][index])
        }
    }
}

module.exports = MXPConfirmProfilePage