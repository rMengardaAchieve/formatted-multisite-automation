/**
* @author drodriguezFDR
* @date 08-01-2022
*/

const SharedCarousel = require('../components_helper/carousel_helper_page.js')

class SharedMoreResourcesCarousel extends SharedCarousel {

    get componentName() { return 'SharedMoreResourcesCarousel' }

    get prevArrowBtn() { return $('[data-testid="home-more-resources-carousel-control-prev"]') }
    get nextArrowBtn() { return $('[data-testid="home-more-resources-carousel-control-next"]') }
    get carouselContainer() { return $('[data-testid="home-more-resources-carousel-container"]') }
    getSliderContainerLocator() { return '[data-testid="home-more-resources-carousel-container"]' }
    get sliderItems() { return $$(`${this.getSliderContainerLocator()} > div`) }
    getSliderItemByIndex(index) { return $(`[data-testid="home-more-resources-carousel-container"] > div:nth-child(${index})`) }
    async getSelectedSlide(index) { return $(`${this.getSliderContainerLocator()} > div:nth-child(${index})[data-testid="home-more-resources-carousel-slide-selected"]`) }
    get sliderItemLinks() { return $$('[data-testid="home-more-resources-carousel-container"] a') }
    get carouselLinkHref() { return '/about' }
    get slideEyebrow() { return $$('[data-testid="home-more-resources-carousel-lead-text"]') }
    get slideTitle() { return $$('[data-testid="home-more-resources-carousel-heading-text"]') }
    get slideCopy() { return $$('[data-testid="home-more-resources-carousel-supporting-text"]') }
    get carouselItems() { return $$('[data-testid="carousel-container-item"]') }

    async isDisplayed() {
        await this.prevArrowBtn.waitForDisplayed()
        await this.carouselContainer.waitForDisplayed()
    }

    async validateCarouselState(currentIndex) {
        await this.validateSlideState(currentIndex)
    }

    async validateCarousel() {
        this.logger.log('Validating more resources carousel')
        await browser.addStep('Verifying slides quantity is the expected', await this.getSliderQuantity() == this.carouselContent.length)
        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1024) await this.verifySliderUsingArrows()
    }

    async validateLinks() {
        this.logger.log('Validating more resources carousel item links')
        for (const elem of await this.sliderItemLinks) {
            await elem.validateAttribute('href', this.carouselLinkHref)
        }
    }

    async validateContent() {
        const carouselContent = await this.getCarouselContent()
        await (await this.carouselContainer).scrollIntoView({ block: 'center' })
        for (let i = 0; i < carouselContent.length; i++) {
            await this.slideEyebrow[i].validateText(carouselContent[i].cardText0)
            await this.slideTitle[i].validateText(carouselContent[i].cardText1)
            await this.slideCopy[i].validateText(carouselContent[i].cardText2)
        }
    }

    async validateCTA() {
        await this.scrollThroughPageToGetElementsLoaded()
        await this.isDisplayed()
        const carouselContent = await this.getCarouselContent()
        const carouselItems = await this.carouselItems

        for (let i = 0; i < carouselItems.length; i++) {
            const carouselItem = await carouselItems[i]
            this.logger.log(`****************** MORE RESOURCES: STARTING INDEX ${i} ******************`)
            await this.scrollThroughPageToGetElementsLoaded()
            await (await this.carouselContainer).scrollIntoView({ block: 'center', behavior: 'smooth' })
            await this.carouselContainer.waitForDisplayed()

            this.logger.log('---------- MORE RESOURCES:: END OF PART 1 ----------')
            // Clicking on card title
            await this.isDisplayed()
            let carouselLinks = await carouselItem.$$(' a')
            await carouselItem.waitForDisplayed()
            this.logger.log('Debugging carouselLinks count: ' + carouselLinks.length)
            await this.validateCtaButtonAndGoBack(carouselLinks[0], carouselContent[i].buttonContent.href)
            await this.scrollThroughPageToGetElementsLoaded()
            await (await this.carouselContainer).scrollIntoView({ block: 'center', behavior: 'smooth' })

            this.logger.log('---------- MORE RESOURCES:: END OF PART 3 ----------')
            // Clicking on card description
            await carouselItem.waitForDisplayed()
            await this.validateCtaButtonAndGoBack(carouselLinks[1], carouselContent[i].buttonContent.href)
            await this.scrollThroughPageToGetElementsLoaded()
            await this.isDisplayed()

            this.logger.log('---------- MORE RESOURCES:: END OF PART 4 ----------')
            this.logger.log(`****************** MORE RESOURCES: END INDEX ${i} ******************`)

        }
    }
}

module.exports = SharedMoreResourcesCarousel
