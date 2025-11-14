/**
* @author rmengarda
* @date 05-19-2025
*/

const BasePage = require('../dotcom_base_page.js')
const utils = require('../../../utils/utils.js')
const MpLandingPage = require('../../external_sites/growth/mp_landing_page.js')

class LandingPageSlider extends BasePage {
    get componentName() { return 'SharedLandingPageSlider' }

    //TODO: improve locators ACX-5210
    get sliderSection() { return $('//section[@data-testid="slider-landing-section"]') }
    get sliderTitle() { return this.sliderSection.$('//h1') }
    get sliderCard1() { return this.sliderSection.$('//ul/li[1]/p') }
    get sliderCard2() { return this.sliderSection.$('//ul/li[2]/p') }
    get sliderCard3() { return this.sliderSection.$('//ul/li[3]/p') }
    get sliderContent() { return this.sliderSection.$('//div[contains(@class, "max-w-[425px]")]//p[1]') }
    get sliderButton() { return this.sliderSection.$('//a//button') }
    get sliderButtonContent() { return this.sliderSection.$('//a//button//p') }

    get slider() { return $('[data-testid="slider-input"] > [class*="MuiSlider-thumb"]') }
    get sliderValue() { return $('[data-testid="slider-dollar-value"]') }
    get sliderValueMin() { return $('[data-testid="slider-min"]') }
    get sliderValueMax() { return $('[data-testid="slider-max"]') }

    getSliderLinkByAmount(amount) { return `&estimated_debt=${amount}` }

    /**
     * Will check hero section is visible as expected
     */
    async isSectionDisplayed() {
        await this.sliderSection.waitForDisplayed()
    }

    async validateContent() {
        await this.isSectionDisplayed()
        await (await this.sliderSection).scrollIntoView()

        await this.sliderTitle.validateText(await this.getSliderTitleContent())

        const card1ActualText = await browser.execute(el => el.innerText, await this.sliderCard1)
        const card1content = await this.getSliderCard1()
        await browser.addStep(`Validating Slider Card 1 text matches contentful: "${card1content}"`, card1ActualText === card1content)

        const card2ActualText = await browser.execute(el => el.innerText, await this.sliderCard2)
        const card2content = await this.getSliderCard2()
        await browser.addStep(`Validating Slider Card 2 text matches contentful: "${card2content}"`, card2ActualText === card2content)

        const card3ActualText = await browser.execute(el => el.innerText, await this.sliderCard3)
        const card3content = await this.getSliderCard3()
        await browser.addStep(`Validating Slider Card 3 text matches contentful: "${card3content}"`, card3ActualText === card3content)

        const sliderConfig = await this.getSliderConfig()
        await this.sliderContent.validateText(sliderConfig.statsTitle)
        await this.sliderButtonContent.validateText(sliderConfig.ctaText)

        await this.sliderValue.validateText(utils.formatValueToStringCurrency(sliderConfig.slider.defaultValue))
        await this.sliderValueMin.validateText(utils.formatValueToStringCurrency(sliderConfig.slider.min))
        await this.sliderValueMax.validateText(utils.formatValueToStringCurrency(sliderConfig.slider.max))
    }

    async validateCTA() {
        await this.isSectionDisplayed()
        const sliderConfig = await this.getSliderConfig()
        await this.validateCtaButtonAndGoBack(await this.sliderButton, sliderConfig.ctaHref)
        await this.validateSliderUsingKeyboard()
        await this.validateSliderUsingClick()
        await this.validateHrefAndSubmit()
    }

    async validateSliderUsingKeyboard() {
        await this.isSectionDisplayed()
        const sliderConfig = await this.getSliderConfig()
        let currentValue = this.convertToNumber(await this.sliderValue.getText())
        await this.slider.click()
        do {
            await browser.keys('ArrowLeft')
            await browser.addStep(
                'Verifying Amount Slider (to Left)',
                this.convertToNumber(await (await this.sliderValue).getText())
                <
                currentValue)
            currentValue = this.convertToNumber(await (await this.sliderValue).getText())
        } while (currentValue !== sliderConfig.slider.min)

        do {
            await browser.keys('ArrowRight')
            await browser.addStep(
                'Verifying Amount Slider (to Right)',
                this.convertToNumber(await (await this.sliderValue).getText())
                >
                currentValue)
            currentValue = this.convertToNumber(await (await this.sliderValue).getText())
        } while (currentValue !== sliderConfig.slider.max)
    }

    async validateSliderUsingClick() {
        const SLIDER_DRAG_LEFT_PIXELS = -30
        const SLIDER_DRAG_RIGHT_PIXELS = 70
        await this.isSectionDisplayed()
        let currentValue = this.convertToNumber(await (await this.sliderValue).getText())
        await (await this.slider).dragAndDrop({ x: SLIDER_DRAG_LEFT_PIXELS, y: 0 })
        await browser.addStep(
            'Verifying Amount Slider (after drag to left))',
            this.convertToNumber(await (await this.sliderValue).getText())
            <
            currentValue)
        currentValue = this.convertToNumber(await (await this.sliderValue).getText())

        await (await this.slider).dragAndDrop({ x: SLIDER_DRAG_RIGHT_PIXELS, y: 0 })
        await browser.addStep(
            'Verifying Amount Slider (after drag to right))',
            this.convertToNumber(await (await this.sliderValue).getText())
            >
            currentValue)
        currentValue = this.convertToNumber(await (await this.sliderValue).getText())
    }

    async validateHrefAndSubmit(backFlag = false) {
        let currentValue = this.convertToNumber(await (await this.sliderValue).getText())
        await this.sliderButton.click()
        await browser.waitForUrl(this.getSliderLinkByAmount(currentValue))
        await browser.waitForPageToLoad()

        if (backFlag) {
            await browser.back()
        } else {
            return new MpLandingPage(currentValue)
        }
    }
}

module.exports = LandingPageSlider