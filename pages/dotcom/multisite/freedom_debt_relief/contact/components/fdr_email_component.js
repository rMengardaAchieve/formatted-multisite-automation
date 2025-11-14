/**
 * @author drodriguez
 * @date 10-30-2025
*/

const envService = require('@ffn/automation-core/utils/wdio/environment_service')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { TEN_SEC } = require('../../../../../../data/constants/time')
const utils = require('../../../../../../utils/utils')

class FDREmailComponent {

    get section() { return $('(//p[@data-testid="email-form-title"])[1]/ancestor::section[1]') }

    get title() { return this.section.$('[data-testid="email-form-title"]') }
    get sentResult() { return this.section.$('p[class*="EmailForm_sent-title"]') }
    get ctaButton() { return this.section.$('[data-testid="submit-button"]') }
    getFormInputTextLocators() { return '(//section[@id="contact"]//input)' }
    get formNameInput() { return $(`${this.getFormInputTextLocators()}[1]`) }
    get formEmailInput() { return $(`${this.getFormInputTextLocators()}[3]`) }
    get formSubjectInput() { return $(`${this.getFormInputTextLocators()}[5]`) }
    get formMessageInput() { return $('textarea[name="message"]') }

    get errorMessages() { return this.section.$$('p[class*="Mui-error"]') }
    get errorMessagesCopy() {
        return [
            'Please enter a first and last name',
            'Please enter a valid email address',
            'Please enter a subject',
            'Please enter a message'
        ]
    }

    //Content

    //Methods
    async componentIsDisplayed() {
        await this.section.waitForExist()
        await this.section.waitForDisplayed()

        await (await this.section).scrollIntoView({ block: 'center' })
    }

    async validateContent() {
        logger.log('Validating content on Email Form Section')

        await browser.waitForPageToLoad()
        await this.componentIsDisplayed()

        const observed = (await (await this.title).getText()).replace(/[‘’]/g, "'")
        const expected = (await this.getEmailFormContent()).title
        await browser.addStep('Validating Email Form text', expected === observed)
    }

    async validateCTA() {
        logger.log('Validating CTA on Email Form Section')
        await this.componentIsDisplayed()

        // Clicking on CTA
        if (envService.isPrd) {
            logger.log('Skipping Form submit on PRD environment and testing CTA verification')
            await this.ctaButton.click() // We are not going to send the form, just validate the button works
            for (const [index, elem] of await this.errorMessages.entries()) {
                await elem.waitForDisplayed()
                await elem.validateText(this.errorMessagesCopy[index])
            }
        } else {
            logger.log('Filling and submitting the form')
            await this.fillContactFormAndSubmit()
            await this.formEmailInput.waitForDisplayed({ reverse: true, timeout: TEN_SEC })
            const expectedForm = await this.getEmailSuccess()
            const observedTitle = utils.normalizeQuotesOnStr(await (await this.title).getText())
            await browser.addStep('Validating Email Form text',
                utils.normalizeQuotesOnStr(expectedForm.title) === observedTitle)
            await this.sentResult.validateText(expectedForm.sentError) // Email proxy is not working on lowerEnv
        }
    }

    async fillContactFormAndSubmit() {
        const formData = require('../../../../../../utils/random_utils.js').getRandomMultisiteFormData()
        await this.componentIsDisplayed()
        await this.formNameInput.setValue(formData.firstName)
        await this.formEmailInput.setValue(formData.email)
        await this.formSubjectInput.setValue(formData.subject)
        await this.formMessageInput.setValue(formData.message)
        await this.ctaButton.click()
    }
}

module.exports = FDREmailComponent