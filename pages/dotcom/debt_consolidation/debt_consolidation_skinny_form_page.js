/**
* @author mhuang
* @date 06-09-23
*/

const contentful = require('../../../utils/contentful.js')
const DotcomBasePage = require('../dotcom_base_page.js')

class DebtConsolidationSkinnyForm extends DotcomBasePage {
    // contentful db
    async getEyebrowContent() { return await contentful.getEntryText('6D7xxyFgAx4ibSGFcVJSUG') }
    async getTitleContent() { return await contentful.getEntryText('I3ddIOO8bgyCKxjFcQxSM') }
    async getSliderConfig() { return await contentful.getEntryText('1s0AwHDq5gxkbD2FRC6pWq') }

    async getExampleTitleContent() { return await contentful.getEntryText('7huKPm6635Uywlw1vGXyew') }
    async getExampleLabelOne() { return await contentful.getEntryText('78DMqCWCOwyvnpSajaJk8Z') }
    async getExampleValueOne() { return await contentful.getEntryText('3FKi7otyHMsGIQ2RLzSGsg') }
    async getExampleLabelTwo() { return await contentful.getEntryText('5CTgx31jHwZgwJ7PvOep6M') }
    async getExampleValueTwo() { return await contentful.getEntryText('3g4El71EfJGQMklCcDHuYC') }
    async getExampleLabelThree() { return await contentful.getEntryText('FzqkqtsONJ9wKqdk4JtOS') }
    async getExampleValueThree() { return await contentful.getEntryText('3M0eWaHdqfP3e2rrh1cndH') }
    async getExampleLabelFour() { return await contentful.getEntryText('3iu77Je1JP2r8hwEK9X9VP') }
    async getExampleValueFour() { return await contentful.getEntryText('7HUf1P9Gq5VdHuzaNFSIJV') }

    // selectors
    get skinnyFormSection() { return $('[data-testid="skinny-form-section"]') }
    get skinnyFormSectionLazyLoadContainer() { return $('[data-testid="lazy-loaded-SkinnyForm"]') }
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

    get exampleTitle() { return $('[data-testid="example-title"]') }
    get exampleLabelOne() { return $('[data-testid="example-label-one"]') }
    get exampleLabelTwo() { return $('[data-testid="example-label-two"]') }
    get exampleLabelThree() { return $('[data-testid="example-label-three"]') }
    get exampleLabelFour() { return $('[data-testid="example-label-four"]') }
    get exampleValueOne() { return $('[data-testid="example-value-one"]') }
    get exampleValueTwo() { return $('[data-testid="example-value-two"]') }
    get exampleValueThree() { return $('[data-testid="example-value-three"]') }
    get exampleValueFour() { return $('[data-testid="example-value-four"]') }
    get exampleDisclaimer() { return $('[data-testid="example-disclaimer"]') }

    get heroHref() { return '/get-started?brand=achieve&section=achieve_dr&loan_amount=${amount}&is_home_owner={answer}' }

    // methods
    async componentIsDisplayed() {
        await this.skinnyFormSection.waitForDisplayed()
        await this.skinnyFormTitle.waitForDisplayed()
    }

    async validateContent() {
        if (await this.skinnyFormSectionLazyLoadContainer.isExisting()) {
            await this.skinnyFormSectionLazyLoadContainer.scrollIntoView()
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

        await this.exampleTitle.validateText(await this.getExampleTitleContent())
        await this.exampleLabelOne.validateText(await this.getExampleLabelOne())
        await this.exampleValueOne.validateText(await this.getExampleValueOne())
        await this.exampleLabelTwo.validateText(await this.getExampleLabelTwo())
        await this.exampleValueTwo.validateText(await this.getExampleValueTwo())
        await this.exampleLabelThree.validateText(await this.getExampleLabelThree())
        await this.exampleValueThree.validateText(await this.getExampleValueThree())
        await this.exampleLabelFour.validateText(await this.getExampleLabelFour())
        await this.exampleValueFour.validateText(await this.getExampleValueFour())
    }

    async validateCTA() {
        if (await this.skinnyFormSectionLazyLoadContainer.isExisting()) {
            await this.skinnyFormSectionLazyLoadContainer.scrollIntoView()
        }
        let skinnyFormButton = await this.skinnyFormButton
        await (await this.skinnyFormContainer).scrollIntoView({ block: 'center' })
        await browser.addStep('Validating CTA is disabled', (await skinnyFormButton.getAttribute('class')).includes('Mui-disabled'))
        await browser.addStep('Validating Radio Group is not existing', !(await (await this.skinnyFormRadioGroup).isExisting()))
        await (await this.sliderContent).click()

        await browser.addStep('Validating Radio Group is existing', await (await this.skinnyFormRadioGroup).isExisting())
        await ((await this.skinnyFormRadioButtons)[0]).click()
        await browser.pause(2000)
        await browser.addStep('Validating CTA is enabled', !(await skinnyFormButton.getAttribute('class')).includes('Mui-disabled'))

        let currentValue = this.convertToNumber(await (await this.sliderCurrentValue).getText())

        let url = (this.heroHref).replace('${amount}', currentValue)
        await this.validateCtaButtonAndGoBack(skinnyFormButton, url)
        await this.componentIsDisplayed()
    }

    async validateSliderUsingClick() {
        await this.skinnyFormEyebrow.scrollIntoView()
        await this.sliderContent.dragAndDrop({ x: await this.sliderContent.getSize('width') + await this.sliderContent.getLocation('x'), y: 0 })
        let currentValue = this.convertToNumber((await (await this.sliderCurrentValue).getText()))
        await browser.addStep('Verifying Amount Slider (after drag)', currentValue == (await this.getSliderConfig()).slider.max)
    }
}

module.exports = DebtConsolidationSkinnyForm