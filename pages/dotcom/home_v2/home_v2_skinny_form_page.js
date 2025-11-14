/**
* @author mhuang
* @date 11-27-23
*/

const contentful = require('../../../utils/contentful.js')
const DotcomBasePage = require('../dotcom_base_page.js')

class HomeV2SkinnyForm extends DotcomBasePage {
    get componentName() { return 'HomeV2SkinnyForm' }

    // contentful db
    async getEyebrowContent() { return await contentful.getEntryText('6Ic8K7v528Islw0vB4XJIb') }
    async getTitleContent() { return await contentful.getEntryText('4y1j4DObHMNeu4xtCmd0N1') }
    async getSliderConfig() { return await contentful.getEntryText('40Fn3MWLxHi9TAs3TxeLsF') }
    async getRecommendedCardsContent() { return await contentful.getEntryText('25gmK8vyiXQjDskGVfiQVt') }

    // selectors
    get skinnyFormSection() { return $('[data-testid="skinny-form-section"]') }
    get skinnyFormLazyLoadContainer() { return $('[data-testid="lazy-loaded-SkinnyForm"]') }
    get skinnyFormEyebrow() { return $('[data-testid="skinny-form-section"] [data-testid="title-divider-eyebrow"]') }
    get skinnyFormTitle() { return $('[data-testid="skinny-form-section"] [data-testid="title-divider-title"]') }

    get skinnyFormContainer() { return $('[data-testid="skinny-form-container"]') }
    get skinnyFormQuestion() { return $('[data-testid="skinny-form-title"]') }

    get skinnyFormMin() { return $('[data-testid="skinny-form-min"]') }
    get skinnyFormMax() { return $('[data-testid="skinny-form-max"]') }
    get skinnyFormStatsQuestion() { return $('[data-testid="skinny-form-stats-title"]') }
    get skinnyFormButton() { return $('[data-testid="skinny-form-cta"]') }
    get skinnyFormButtonText() { return $('[data-testid="skinny-form-cta"] p') }
    get sliderCurrentValue() { return $('[data-testid="product-hero-dollar-value"]') }
    get sliderContent() { return $('[data-testid="skinny-form-input"]') }
    get skinnyFormRadioGroup() { return $('[data-testid="skinny-form-radio-group"]') }
    get skinnyFormRadioButtons() { return $$('[name="radio-buttons-group"]') }

    // skinny form recommended cards
    get skinnyFormRecommendedCards() { return $('[data-testid="skinny-form-section-recommended-cards"]') }
    get recommendedCardsCTAS() { return $$('[data-testid="cards-list-item"] a') }
    get startOverCTA() { return $('[data-testid="mad-lib-results-reset"]') }

    // methods
    async isComponentDisplayed() {
        this.logger.log(`Verifying ${this.componentName} is displayed`)
        await this.skinnyFormSection.waitForExist()
    }

    async validateContent() {
        if (await this.skinnyFormLazyLoadContainer.isExisting()) {
            await this.skinnyFormLazyLoadContainer.scrollIntoView()
        }
        let sliderConfigContent = await this.getSliderConfig()
        await (await this.skinnyFormContainer).scrollIntoView({ block: 'center' })
        await this.skinnyFormEyebrow.validateText(await this.getEyebrowContent())
        await this.skinnyFormTitle.validateText(await this.getTitleContent())
        await this.skinnyFormQuestion.validateText(sliderConfigContent.sliderQuestion)
        await this.skinnyFormStatsQuestion.validateText(sliderConfigContent.sliderStatsTitle)
        await this.skinnyFormMin.validateText(this.getFormattedAmount(sliderConfigContent.slider.min))
        await this.skinnyFormMax.validateText(this.getFormattedAmount(sliderConfigContent.slider.max))
        await this.sliderCurrentValue.validateText(this.getFormattedAmount(sliderConfigContent.initialValue))
        await this.skinnyFormButtonText.validateText(sliderConfigContent.ctaText)
    }

    async validateCTA() {
        if (await this.skinnyFormLazyLoadContainer.isExisting()) {
            await this.skinnyFormLazyLoadContainer.scrollIntoView()
        }
        const skinnyFormButton = await this.skinnyFormButton
        const cardContent = await this.getRecommendedCardsContent()
        const length = cardContent.length + 1 // Add 1 for an extra start over cta
        await (await this.skinnyFormContainer).scrollIntoView({ block: 'center' })

        for (let i = 0; i < length; i++) {
            if (await this.skinnyFormLazyLoadContainer.isExisting()) {
                await this.skinnyFormLazyLoadContainer.scrollIntoView()
            }
            await (await this.skinnyFormContainer).scrollIntoView({ block: 'center' })
            await browser.addStep('Validating CTA is disabled', await skinnyFormButton.getAttribute('disabled') === 'true')
            await browser.addStep('Validating Radio Group is not existing', !(await (await this.skinnyFormRadioGroup).isExisting()))
            await (await this.sliderContent).click()

            await browser.addStep('Validating Radio Group is existing', await (await this.skinnyFormRadioGroup).isExisting())
            await ((await this.skinnyFormRadioButtons)[0]).click()
            await browser.pause(500)
            await browser.addStep('Validating CTA is enabled', await skinnyFormButton.getAttribute('disabled') === null)
            await skinnyFormButton.click()
            await browser.pause(1000)
            await browser.addStep('Validating Recommended Cards are existing', await (await this.skinnyFormRecommendedCards).isExisting())

            // If the index is the last index then click the start over cta and validate it else validate the product cards
            if (i === length - 1) {
                this.logger.log('validateCTA | Last index - clicking Start Over CTA')
                await this.clickWithFallback(this.startOverCTA)
                await browser.addStep('Validating that the Skinny Form Appears After Clicking Start Over', await (await this.skinnyFormContainer).isDisplayed())
            } else {
                const skinnyFormProductCards = await this.recommendedCardsCTAS
                await skinnyFormProductCards[i].scrollIntoView({ block: 'center' })
                await this.validateCtaButtonAndGoBack(skinnyFormProductCards[i], cardContent[i].buttonContent.href)
                await this.isComponentDisplayed()
            }
        }
    }

    async validateSliderUsingClick() {
        await this.skinnyFormEyebrow.scrollIntoView()
        await this.sliderContent.dragAndDrop({ x: await this.sliderContent.getSize('width') + await this.sliderContent.getLocation('x'), y: 0 })
        let currentValue = this.convertToNumber((await (await this.sliderCurrentValue).getText()))
        await browser.addStep('Verifying Amount Slider (after drag)', currentValue == (await this.getSliderConfig()).slider.max)
    }
}

module.exports = HomeV2SkinnyForm