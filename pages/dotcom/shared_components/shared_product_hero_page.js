/**
* @author drodriguezFDR
* @date 07-25-2022
*/

const BasePage = require('../dotcom_base_page.js')
const MpLandingPage = require('../../external_sites/growth/mp_landing_page.js')
const { ONE_SEC } = require('../../../data/constants/time.js')

class SharedProductHero extends BasePage {

    get componentName() { return 'SharedProductHero' }
    get heroBreadcrumb() { return $$('[data-testid="product-hero-breadcrumb-text"]') }
    get heroTitle() { return $$('[data-testid="product-hero-title-text"]') }
    get heroSubtitleDesktop() { return $('[data-testid="product-hero-title-text"] ~p') }
    get heroSubtitleMobile() { return $('[data-testid="product-hero-blue-text"]') }

    //Hero Container
    get sliderTitle() { return $$('[data-testid="product-hero-slider-title"]') }
    get sliderCurrentValue() { return $$('[data-testid="product-hero-dollar-value"]') }
    get sliderMinValue() { return $$('[data-testid="product-hero-slider-min"]') }
    get sliderMaxValue() { return $$('[data-testid="product-hero-slider-max"]') }
    get sliderSubmitBtn() { return $$('a:has([data-testid="product-hero-slider-cta"])') }

    //Hero Slider Item
    get sliderContent() { return $$('[data-testid="product-hero-slider-input"]') }

    get sliderStatsTitle() { return $('[data-testid="product-hero-slider-stats-title"]') }
    getStatsContainer() { return '//div[@data-testid="product-hero-slider-container"]/div/div[5]' }
    get statsItems() { return $$(this.getStatsContainer() + '/div') }
    getStatsItemTitleByIndex(index) { return $$(this.getStatsContainer() + `/div[${index}]//*[@data-testid="product-hero-slider-stat-value"]`) }
    getStatsItemDescByIndex(index) { return $$(this.getStatsContainer() + `/div[${index}]//*[@data-testid="product-hero-slider-stat-desc"]`) }

    get sliderButtonText() { return 'Get started' }

    //Method
    async validateContent() {
        //TODO: Revert this change when the bug is fixed
        let isDesktopFlag = 0, heroSubtitle
        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1280) {
            heroSubtitle = await this.heroSubtitleDesktop
        } else {
            heroSubtitle = await this.heroSubtitleMobile
            isDesktopFlag = 1
        }

        await this.heroBreadcrumb[isDesktopFlag].waitForDisplayed()
        await this.heroBreadcrumb[isDesktopFlag].validateText(this.breadCrumbText)
        await this.heroTitle[isDesktopFlag].validateText(this.heroTitleText)
        await heroSubtitle.validateText(this.sliderSubtitleText)

        await this.sliderTitle[isDesktopFlag].validateText(this.sliderTitleText)
        await this.sliderMinValue[isDesktopFlag].validateText((this.getFormattedAmount(this.sliderConfig.min)))
        await this.sliderMaxValue[isDesktopFlag].validateText((this.getFormattedAmount(this.sliderConfig.max) + ((this.sliderConfig.maxPlus) ? '+' : '')))

        for (let i = 0; i < await this.statsItems.length / 2; i++) {
            await this.getStatsItemTitleByIndex(i + 1)[isDesktopFlag].validateText(this.statsContent[i].title)
            await this.getStatsItemDescByIndex(i + 1)[isDesktopFlag].validateText(this.statsContent[i].text)
        }
    }

    async validateSliderUsingKeyboard() {
        //TODO: Revert this change when the bug is fixed
        const isDesktopFlag = (await browser.getWindowSize()).width >= this.cssBreakpoints.width1280 ? 0 : 1
        await this.heroBreadcrumb[isDesktopFlag].waitForDisplayed()
        let currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())
        await this.sliderContent[isDesktopFlag].click()
        do {
            await browser.keys('ArrowLeft')
            await browser.addStep('Verifying Amount Slider (to Left)', this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText()) < currentValue)
            currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())
            await browser.addStep('Verifying new href amount', (await ((await this.sliderSubmitBtn)[isDesktopFlag]).getAttribute('href')).includes(currentValue))
        } while (currentValue !== this.sliderConfig.min)

        do {
            await browser.keys('ArrowRight')
            await browser.addStep('Verifying Amount Slider (to Right)', this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText()) > currentValue)
            currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())
            await browser.addStep('Verifying new href amount', (await ((await this.sliderSubmitBtn)[isDesktopFlag]).getAttribute('href')).includes(currentValue))
        } while (currentValue !== this.sliderConfig.max)
    }

    async validateSliderUsingClick() {
        //TODO: Revert this change when the bug is fixed
        const isDesktopFlag = (await browser.getWindowSize()).width >= this.cssBreakpoints.width1280 ? 0 : 1
        await this.heroBreadcrumb[isDesktopFlag].waitForDisplayed()
        let currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())
        await (await this.sliderContent)[isDesktopFlag].dragAndDrop({ x: -30, y: 0 })
        await browser.addStep('Verifying Amount Slider (after drag to left))', this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText()) < currentValue)
        currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())

        await (await this.sliderContent)[isDesktopFlag].dragAndDrop({ x: 70, y: 0 })
        await browser.addStep('Verifying Amount Slider (after drag to right))', this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText()) > currentValue)
        currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())
    }

    async validateHrefAndSubmit() {
        //TODO: Revert this change when the bug is fixed
        const isDesktopFlag = (await browser.getWindowSize()).width >= this.cssBreakpoints.width1280 ? 0 : 1
        let currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[isDesktopFlag].getText())
        await browser.addStep('Verifying hero HREF', (await this.sliderSubmitBtn[isDesktopFlag].getAttribute('href')).includes((this.heroHref).replace('${amount}', currentValue)))
        await this.sliderSubmitBtn[isDesktopFlag].click()
        return new MpLandingPage(currentValue)
    }

    async validateCTA() {
        await this.scrollThroughPageToGetElementsLoaded()
        let sliderSubmitButton, currentValue
        //Wait for slider to move from 0 to initial value
        await browser.pause(ONE_SEC)
        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1280) {
            await (await this.sliderCurrentValue)[0].waitForDisplayed()
            currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[0].getText())
            sliderSubmitButton = await this.sliderSubmitBtn[0]
        } else {
            await (await this.sliderCurrentValue)[1].waitForDisplayed()
            currentValue = this.convertToNumber(await (await this.sliderCurrentValue)[1].getText())
            sliderSubmitButton = await this.sliderSubmitBtn[1]
        }
        await sliderSubmitButton.waitForDisplayed()
        await sliderSubmitButton.validateHref((this.heroHref).replace('${amount}', currentValue))
    }
}

module.exports = SharedProductHero