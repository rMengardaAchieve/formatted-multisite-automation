/**
* @author rmengarda
* @date 06-03-2025
*/

const BasePage = require('../dotcom_base_page.js')
const MpLandingPage = require('../../external_sites/growth/mp_landing_page.js')
const { ONE_SEC, TWENTY_FIVE_SEC } = require('../../../data/constants/time.js')
const utils = require('../../../utils/utils.js')

class SharedLandingPageHero extends BasePage {
    get componentName() { return 'SharedLandingPageHero' }

    get heroBreadcrumb() { return $$('[data-testid="product-hero-breadcrumb-text"]') }
    get heroTitle() { return $$('[data-testid="product-hero-title-text"]') }
    get heroSubtitleXL() { return $('[data-testid*="Use the equity"]') }
    get heroSubtitleL() { return $('[data-testid="product-hero-blue-text"]') }

    get heroButton() { return $$('a:has([data-testid="product-hero-slider-cta"])') }

    get sliderTitle() { return $$('[data-testid="product-hero-slider-title"]') }
    get sliderCurrentValue() { return $$('[data-testid="product-hero-dollar-value"]') }
    get sliderMinValue() { return $$('[data-testid="product-hero-slider-min"]') }
    get sliderMaxValue() { return $$('[data-testid="product-hero-slider-max"]') }
    get sliderContent() { return $$('[data-testid="product-hero-slider-input"]') }
    get sliderContainer() { return $$('[data-testid="product-hero-slider-container"]') }

    getSliderStatsTitle(isDesktopFlag) { return this.sliderContainer[isDesktopFlag].$('[data-testid="product-hero-slider-stats-title"]') }
    getSliderStatsItemValues(isDesktopFlag) {
        return this.sliderContainer[isDesktopFlag].$$('[data-testid="product-hero-slider-stat-value"]')
    }
    getSliderStatsItemDescriptions(isDesktopFlag) {
        return this.sliderContainer[isDesktopFlag].$$('[data-testid="product-hero-slider-stat-desc"]')
    }

    //Method
    async isDisplayed() {
        const isDesktopFlag = (await browser.getWindowSize()).width >= this.cssBreakpoints.width1280 ? 0 : 1
        let sliderElem = (await this.sliderCurrentValue)[isDesktopFlag]
        let heroTitleElem = (await this.heroTitle)[isDesktopFlag]
        // Using waitUntil seeing sometimes we are getting undefined elements when needs some time to get loaded
        try {
            await browser.waitUntil(async () => {
                sliderElem = (await this.sliderCurrentValue)[isDesktopFlag]
                heroTitleElem = (await this.heroTitle)[isDesktopFlag]

                return sliderElem != undefined && heroTitleElem != undefined
            }, { timeout: TWENTY_FIVE_SEC, interval: ONE_SEC, timeoutMsg: 'LandingPage hero is not visible' })
        } catch (error) {
            this.logger.log('LandingPage hero is not visible or elements are undefined')
        }

        await sliderElem.waitForExist()
        await sliderElem.waitForDisplayed()
        await heroTitleElem.waitForDisplayed()
    }

    async validateContent() {
        const isDesktopFlag = (await browser.getWindowSize()).width >= this.cssBreakpoints.width1280 ? 0 : 1

        await this.heroTitle[isDesktopFlag].waitForDisplayed()
        await this.heroTitle[isDesktopFlag].scrollIntoView()

        await this.heroBreadcrumb[isDesktopFlag].validateText(await this.getHeroBreadcrumbContent())
        await this.heroTitle[isDesktopFlag].validateText(await this.getHeroTitleContent())
        this.logger.log(`shared_landing_page | validateContent | Is desktop: ${isDesktopFlag == 0}`)
        if (isDesktopFlag === 0) {
            await this.heroSubtitleXL.validateText(await this.getHeroSubtitleContent())
        } else {
            await this.heroSubtitleL.validateText(await this.getHeroSubtitleContent())
        }

        const sliderConfig = await this.getHeroSliderConfig()

        await this.heroButton[isDesktopFlag].validateText(sliderConfig.ctaText)

        await this.sliderTitle[isDesktopFlag].validateText(await this.getHeroSliderTextContent())
        await this.sliderMinValue[isDesktopFlag].validateText(utils.formatValueToStringCurrency(sliderConfig.slider.min))
        await this.sliderMaxValue[isDesktopFlag].validateText(utils.formatValueToStringCurrency(sliderConfig.slider.max))

        const sliderStatsTitle = this.getSliderStatsTitle(isDesktopFlag)
        await sliderStatsTitle.validateText(await this.getHeroSliderStatsTitleContent())

        const sliderStatsItemValues = this.getSliderStatsItemValues(isDesktopFlag)
        const sliderStatsItemDescriptions = this.getSliderStatsItemDescriptions(isDesktopFlag)

        for (let i = 0; i < sliderConfig.stats.length; i++) {
            await sliderStatsItemValues[i].validateText(sliderConfig.stats[i].figure)
            await sliderStatsItemDescriptions[i].validateText(sliderConfig.stats[i].group)
        }
    }

    async validateSliderUsingKeyboard() {
        const isDesktopFlag = (await browser.getWindowSize()).width >= this.cssBreakpoints.width1280 ? 0 : 1
        await this.heroBreadcrumb[isDesktopFlag].waitForDisplayed()
        await this.sliderContent[isDesktopFlag].click()
        await this.sliderContent[isDesktopFlag].jsClick()
        let currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())
        const sliderConfig = await this.getHeroSliderConfig()
        let keyPressCount = 0
        do {
            await browser.keys('ArrowLeft')
            await browser.addStep(
                'Verifying Amount Slider (to Left)',
                this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())
                <
                currentValue)
            currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())
            await browser.addStep(
                'Verifying new href amount',
                (await ((await this.heroButton)[isDesktopFlag]).getAttribute('href')).includes(currentValue))
            keyPressCount++
        } while (currentValue !== sliderConfig.slider.min && keyPressCount < 5)

        keyPressCount = 0 // Count reset
        do {
            await browser.keys('ArrowRight')
            await browser.addStep(
                'Verifying Amount Slider (to Right)',
                this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())
                >
                currentValue)
            currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())
            await browser.addStep(
                'Verifying new href amount',
                (await ((await this.heroButton)[isDesktopFlag]).getAttribute('href')).includes(currentValue))
            keyPressCount++
        } while (currentValue !== sliderConfig.slider.max && keyPressCount < 10)
    }

    async validateSliderUsingClick() {
        const SLIDER_DRAG_LEFT_PIXELS = -30
        const SLIDER_DRAG_RIGHT_PIXELS = 70
        const isDesktopFlag = (await browser.getWindowSize()).width >= this.cssBreakpoints.width1280 ? 0 : 1
        await this.heroBreadcrumb[isDesktopFlag].waitForDisplayed()
        let currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())
        await (await this.sliderContent)[isDesktopFlag].dragAndDrop({ x: SLIDER_DRAG_LEFT_PIXELS, y: 0 })
        await browser.addStep(
            'Verifying Amount Slider (after drag to left))',
            this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())
            <
            currentValue)
        currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())

        await (await this.sliderContent)[isDesktopFlag].dragAndDrop({ x: SLIDER_DRAG_RIGHT_PIXELS, y: 0 })
        await browser.addStep(
            'Verifying Amount Slider (after drag to right))',
            this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())
            >
            currentValue)
        currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())
    }

    async validateHrefAndSubmit() {
        const isDesktopFlag = (await browser.getWindowSize()).width >= this.cssBreakpoints.width1280 ? 0 : 1
        let currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())
        const sliderConfig = await this.getHeroSliderConfig()
        const expectedHref = sliderConfig.ctaLinkBase + `&loan_amount=${currentValue}`
        await browser.addStep('Verifying hero HREF', (await this.heroButton[isDesktopFlag].getAttribute('href')).includes(expectedHref))
        await this.heroButton[isDesktopFlag].click()
        return new MpLandingPage(currentValue)
    }

    async validateCTA() {
        let sliderSubmitButton, currentValue
        //Wait for slider to move from 0 to initial value
        await browser.pause(ONE_SEC)
        this.logger.log(`Resolution: ${(await browser.getWindowSize()).width}`)
        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1280) {
            this.logger.log('validateCTA | Is desktop')
            const sliderElem = (await this.sliderCurrentValue)[0]
            currentValue = this.convertToNumber(await sliderElem.getText())
            sliderSubmitButton = await this.heroButton[0]
        } else {
            this.logger.log('validateCTA | Is mobile')
            currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[1].getText())
            sliderSubmitButton = await this.heroButton[1]
        }

        await sliderSubmitButton.waitForDisplayed()
        const sliderConfig = await this.getHeroSliderConfig()
        await sliderSubmitButton.validateHref(sliderConfig.ctaLinkBase + `&loan_amount=${currentValue}`)
    }
}

module.exports = SharedLandingPageHero