/**
* @author mhuang
* @date 02-27-2023
*/

const BasePage = require('../dotcom_base_page.js')

class PartnersLogoCarousel extends BasePage {    

    // element selectors
    get carouselContainer() { return $('[data-testid="multi-slider-container"]') }
    get carouselSlides() { return $$('[data-testid="multi-slider-container"] > div')}
    get carouselNextControl() { return $('[data-testid="multi-slider-control-next"]') }
    get carouselPrevControl() { return $('[data-testid="multi-slider-control-prev"]') } 

    async validateCTA() {
        await this.carouselContainer.scrollIntoView({block:'center'})

        const len = (await this.carouselSlides).length
        
        for (let i = 1; i < len; i++) {
            await this.carouselNextControl.click()
            await browser.pause(2000)
            await browser.addStep('Verifying carousel slider is selected moving right ', await (await this.carouselSlides[i]).isDisplayedInViewport())
        }
        
        for (let i = len - 2; i >= 0; i--) {
            await this.carouselPrevControl.click()
            await browser.pause(2000)
            await browser.addStep('Verifying carousel slider is selected moving left ', await (await this.carouselSlides[i]).isDisplayedInViewport())
        }
    }   
}

module.exports = PartnersLogoCarousel