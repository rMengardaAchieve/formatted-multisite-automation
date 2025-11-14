/**
* @author mhuang
* @date 01-25-2023
*/

const SharedCarousel = require('../components_helper/carousel_helper_page.js')

class EmployeeStoriesHero extends SharedCarousel {    
    get prevArrowBtn() { return $('[data-testid="employee-stories-hero-control-prev"]') }
    get nextArrowBtn() { return $('[data-testid="employee-stories-hero-control-next"]') }
    getSliderContainerLocator() { return '[data-testid="employee-stories-hero-container"]' }
    get sliderItems() { return $$(`${this.getSliderContainerLocator()} > div`) }
    getSelectedSlide(index) { return $(`${this.getSliderContainerLocator()} > div:nth-child(${index})[data-testid="employee-stories-hero-slide-selected"]`) }
    get dotsControlList() { return $$('[data-testid*="carousel-indicator"]')}
}

module.exports = EmployeeStoriesHero