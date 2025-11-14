/**
* @author rmengarda
* @date 05-19-2025
*/

const BasePage = require('../dotcom_base_page.js')

class LandingPageRegisterForm extends BasePage {
    get componentName() { return 'SharedLandingPageRegisterForm' }

    //TODO: improve locators ACX-5209
    get formSection() { return '//div[contains(@class, "PartnersRegisterForm_partners-section-form")]' }
    get formIntro() { return $(this.formSection + '//div[contains(@class, "PartnersRegisterForm_partners-section-title")]//p') }
    get formFirstName() { return $(this.formSection + '//input[@name="firstName"]') }
    get formLastName() { return $(this.formSection + '//input[@name="lastName"]') }
    get formEmailAddress() { return $(this.formSection + '//input[@name="email"]') }
    get formPhoneNumber() { return $(this.formSection + '//input[@name="phoneNumber"]') }
    get formCopy() { return $(this.formSection + '//div[contains(@class, "PartnersRegisterForm_submit-button-container")]//p') }
    get formButton() { return $(this.formSection + '//button') }
    get formButtonContent() { return $(this.formSection + '//button//p') }

    get formResponseSection() { return '//section[contains(@class, "PartnersRegisterForm_partners-section")]' }
    get formResponse() { return $(this.formResponseSection + '//p[contains(@class, "PartnersRegisterForm_sent-title")]') }
    get formCtaButton() { return $(this.formResponseSection + '//button') }
    get formCtaButtonContent() { return $(this.formResponseSection + '//button//p') }

    /**
     * Will check form section is visible as expected
     */
    async isFormDisplayed() {
        await this.formIntro.waitForDisplayed()
    }

    async submitForm() {
        await this.formFirstName.setValue('test')
        await this.formLastName.setValue('test')
        await this.formEmailAddress.setValue('test@test.com')
        await this.formPhoneNumber.setValue('2134567890')
        await this.formButton.click()
    }

    async validateContent() {
        await this.isFormDisplayed()
        await this.formIntro.validateText(await this.getRegisterFormSFIntro())
        await this.formCopy.validateText(
            (await this.getRegisterFormCopy()).replace(
                '%cta_text%',
                (await this.formButtonContent.getText())
            )
        )
        await this.submitForm()
        await browser.waitForPageToLoad()
        await this.formResponse.validateText(await this.getRegisterFormResponse())
        await this.formCtaButtonContent.validateText((await this.getRegisterFormCtaButtonResponse()).text)
    }

    async validateCTA() {
        await this.submitForm()
        await browser.waitForPageToLoad()
        await this.validateCtaButtonAndGoBack(
            await this.formCtaButton,
            (await this.getRegisterFormCtaButtonResponse()).href
        )
    }
}

module.exports = LandingPageRegisterForm