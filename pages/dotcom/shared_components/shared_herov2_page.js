/**
* @author mhuang
* @date 12-20-2022
*/

const BasePage = require('../dotcom_base_page.js')
const cssData = require('../../../data/dotcom/css_data.js')
const utils = require('../../../utils/utils.js')
const MpLandingPage = require('../../external_sites/growth/mp_landing_page.js')
class HeroV2 extends BasePage {
    get componentName() { return 'HeroV2' }
    get heroSection() { return $('section[data-testid="HomeHeroV2_section"]') }
    get heroEyebrow() { return $('[data-testid="HomeHeroV2_eyebrow"]') }
    get heroTitle() { return $('[data-testid="HomeHeroV2_title"]') }
    get heroSubtitle() { return $('[data-testid="HomeHeroV2_subtitle"]') }
    get heroButton() { return $('section[data-testid="HomeHeroV2_section"] button') }
    get heroLink() { return $('section[data-testid="HomeHeroV2_section"] a') }
    get heroButtonContent() { return $('//section[@data-testid="HomeHeroV2_section"]//button//span | //section[@data-testid="HomeHeroV2_section"]//button//p') }

    get heroSliderContainer() { return $('[data-testid="HomeHeroV2_slidertool"]') }
    get heroSlider() { return $('[data-testid="product-hero-slider-input"] > [class*="MuiSlider-thumb"]') }
    get heroSliderValue() { return $('[data-testid="HomeHeroV2_slidertool"] > p') }
    get heroSliderValues() {
        return $$('[data-testid="product-hero-slider-input"] .MuiSlider-markLabel p')
    }
    getHeroLoanAmountUrl(amount) { return `loan_amount=${amount}` }

    //CSS Style
    get heroTitleDesktopCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.small.displayS10Medium) }
    get heroHeaderDesktopCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.large.displayL10Bold) }
    get heroContentDesktopCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.small.displayS20Regular) }

    get heroTitleMobileCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.small.displayS10) }
    get heroHeaderMobileCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.medium.displayM10Bold) }
    get heroContentMobileCss() { return Object.assign({ color: cssData.colors.white }, cssData.globalTypo.xSmall.displayXS30Medium) }

    /**
     * Will check hero section is visible as expected
     */
    async isSectionDisplayed() {
        await this.heroSection.waitForDisplayed()
    }

    async validateContent() {
        await this.isSectionDisplayed()
        await (await this.heroSection).scrollIntoView()
        if (await (await this.heroEyebrow).isExisting()) {
            await this.heroEyebrow.validateText((await this.getHeroEyebrowContent()).toUpperCase())
        }
        await this.heroTitle.validateText(await this.getHeroTitleContent())
        await this.heroSubtitle.validateText(await this.getHeroSubtitleContent())
        await this.heroButtonContent.validateText((await this.getHeroButtonContent()).text)

        if (await (await this.heroSliderContainer).isExisting()) {
            const sliderConfig = await this.getHeroSliderConfig()
            await this.heroSliderValue.validateText(utils.formatValueToStringCurrency(sliderConfig.slider.defaultValue))
            const heroSliderValueMin = await this.heroSliderValues.then((els) => els[0])
            const heroSliderValueMax = await this.heroSliderValues.then((els) => els[els.length - 1])
            heroSliderValueMin.validateText(utils.formatValueToStringCurrency(sliderConfig.slider.min))
            heroSliderValueMax.validateText(utils.formatValueToStringCurrency(sliderConfig.slider.max))
        }

    }

    async validateCTA() {
        await this.isSectionDisplayed()
        await this.validateCtaButtonAndGoBack(await this.heroButton, await this.heroLink.getAttribute('href'))
    }

    async validateSliderUsingKeyboard() {
        await this.isSectionDisplayed()
        const sliderConfig = await this.getHeroSliderConfig()
        let currentValue = this.convertToNumber(await this.heroSliderValue.getText())
        await this.heroSlider.waitForClickable()
        await this.heroSlider.click()
        await this.heroSlider.jsClick()
        let keyPressCount = 0
        do {
            await browser.keys('ArrowLeft')
            await browser.addStep(
                'Verifying Amount Slider (to Left)',
                this.convertToNumber(await (await this.heroSliderValue).getText()) < currentValue
            )
            currentValue = this.convertToNumber(await (await this.heroSliderValue).getText())
            await browser.addStep('Verifying new href amount', (await (await this.heroLink).getAttribute('href')).includes(currentValue))
            keyPressCount++
        } while (currentValue !== sliderConfig.slider.min && keyPressCount < 5)

        keyPressCount = 0 // Count reset
        do {
            await browser.keys('ArrowRight')
            await browser.addStep(
                'Verifying Amount Slider (to Right)',
                this.convertToNumber(await (await this.heroSliderValue).getText()) > currentValue
            )
            currentValue = this.convertToNumber(await (await this.heroSliderValue).getText())
            await browser.addStep('Verifying new href amount', (await (await this.heroLink).getAttribute('href')).includes(currentValue))
            keyPressCount++
        } while (currentValue !== sliderConfig.slider.max && keyPressCount < 10)
    }

    async validateSliderUsingClick() {
        const SLIDER_DRAG_LEFT_PIXELS = -30
        const SLIDER_DRAG_RIGHT_PIXELS = 70
        await this.isSectionDisplayed()
        let currentValue = this.convertToNumber(await (await this.heroSliderValue).getText())
        await (await this.heroSlider).dragAndDrop({ x: SLIDER_DRAG_LEFT_PIXELS, y: 0 })
        await browser.addStep(
            'Verifying Amount Slider (after drag to left))',
            this.convertToNumber(await (await this.heroSliderValue).getText()) < currentValue
        )
        currentValue = this.convertToNumber(await (await this.heroSliderValue).getText())

        await (await this.heroSlider).dragAndDrop({ x: SLIDER_DRAG_RIGHT_PIXELS, y: 0 })
        await browser.addStep(
            'Verifying Amount Slider (after drag to right))',
            this.convertToNumber(await (await this.heroSliderValue).getText()) > currentValue
        )
        currentValue = this.convertToNumber(await (await this.heroSliderValue).getText())
    }

    async validateHrefAndSubmit(backFlag = false) {
        let currentValue = this.convertToNumber(await (await this.heroSliderValue).getText())
        await browser.addStep(
            'Verifying hero HREF',
            (await this.heroLink.getAttribute('href')).includes(this.getHeroLoanAmountUrl(currentValue))
        )
        await this.heroButton.click()
        await browser.waitForUrl(this.getHeroLoanAmountUrl(currentValue))
        if (backFlag) {
            await browser.back() // if we want to go back to current url we need to build a new method to handle that
        } else {
            return new MpLandingPage(currentValue) // Keep this behavior. Some specs needs to land on MP
        }
    }

}

module.exports = HeroV2