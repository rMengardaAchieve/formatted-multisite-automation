/**
* @author drodriguezFDR
* @date 07-27-2022
*/

const BasePage = require('../dotcom_base_page.js')

class HPHeroSlider extends BasePage {

    getSlideTestIdFormat() { return 'home-hero-slide-' }

    getDotTestIdFormat() { return 'home-hero-indicator-' }

    getSlideItemByIndex(index) { return $(`(//ul/li/div[@data-testid="home-hero-slide-${index}"])[1]/..`) }

    get prevArrowBtn() { return $('[data-testid="home-hero-carousel-prev-arrow"]') }

    get nextArrowBtn() { return $('[data-testid="home-hero-carousel-next-arrow"]') }

    get dotsControlList() { return $$('ul.control-dots > li') }

    get sliderItems() { return $$('ul.slider > li') }

    get selectedSlide() { return $('ul.slider > li.selected > div') }

    get selectedSliderBtn() { return $('ul.slider > li.selected a') }

    get selectedDot() { return $('//ul[@class="control-dots"]/li[contains(@class,"Carousel_selected")]') }
    
    getSelectedDotByTitle(index) { return $(`ul.control-dots > li[title='Selected: slide item ${index}']`)}

    //Content
    get btnHrefContent() { return '/get-started?brand=achieve&section=achieve_web'}

    //Methods
    async getSliderQuantity() {
        return await (this.sliderItems).length - 2
    }

    async getDotsQuantity() {
        return await (this.dotsControlList).length
    }

    async validateCTA() {
        for (const [index,elem] of (await this.dotsControlList).entries()) {
            await elem.waitForDisplayed()
            await elem.click()
            await (await this.getSelectedDotByTitle(index + 1)).waitForExist()
            await (await this.getSelectedDotByTitle(index + 1)).waitForDisplayed()
            await (await this.selectedSliderBtn).validateHref(this.btnHrefContent)
        }
    }
}

module.exports = HPHeroSlider
