/**
* @author drodriguezFDR
* @date 08-01-2022
*/

const SharedCarousel = require('../components_helper/carousel_helper_page.js')

class SharedTestimonialsCarousel extends SharedCarousel {

    get componentName() { return 'SharedTestimonialsCarousel' }

    get prevArrowBtn() { return $('[data-testid="home-testimonial-carousel-control-prev"]') }

    get nextArrowBtn() { return $('[data-testid="home-testimonial-carousel-control-next"]') }

    get dotsControlList() { return $$('[class*="flat-carousel-indicators"]') }

    getSliderContainerLocator() { return '[data-testid="home-testimonial-carousel-container"]' }

    getSliderItemByIndex(index) { return $(`[data-testid="home-testimonial-carousel-container"] > div:nth-child(${index})`) }

    get sliderItems() { return $$(`${this.getSliderContainerLocator()} > div`) }

    async getSelectedSlide(index) { return $(`${this.getSliderContainerLocator()} > div:nth-child(${index})[data-testid="home-testimonial-carousel-slide-selected"]`) }

    async getDotByIndex(index) { return $(`//section[contains(@class,'FlatCarousel_section')]//button[@data-testid="carousel-indicator-${index}"]`) }

    //Method
    async validateCarousel() {
        this.logger.log('Validating testimonial carousel')
        await browser.addStep('Verifying slides and dot indicator quantity are the same', await this.getDotsQuantity() == await this.getSliderQuantity())
        await browser.addStep('Verifying slides quantity is the expected', await this.getSliderQuantity() == this.carouselContent.length)
        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1024) await this.verifySliderUsingArrows()
    }

}

module.exports = SharedTestimonialsCarousel
