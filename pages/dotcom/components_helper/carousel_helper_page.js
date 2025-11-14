/**
* @author drodriguezFDR
* @date 08-01-2022
*/

const BasePage = require('../dotcom_base_page.js')

class SharedCarouselHelper extends BasePage {

    //Methods
    async getSliderQuantity() {
        return await (this.sliderItems).length
    }

    async getDotsQuantity() {
        return await (this.dotsControlList).length
    }

    async verifySliderUsingArrows() {
        //Verifying carousel arrows by going right then left
        await this.runSliderValidationUsingArrows()
    }

    async runSliderValidationUsingArrows() {
        // Scroll to carousel
        await this.sliderItems[0].scrollIntoView()

        // Validate first carousel slide
        let sliderIndex = 1
        await this.validateSlideSelected(sliderIndex, this.getSliderItemByIndex(sliderIndex))

        // Move right on carousel
        while (await (await (this.nextArrowBtn.getAttribute('aria-disabled'))).includes('false')) {
            await this.nextArrowBtn.click()
            sliderIndex++
            this.logger.log(`Clicking right carousel to slide #${sliderIndex}`)
            await browser.pause(1000) // Pause to account for carousel animations
            await this.validateSlideSelected(sliderIndex, this.getSliderItemByIndex(sliderIndex))
        }

        // Move left on carousel
        while (await (await (this.prevArrowBtn.getAttribute('aria-disabled'))).includes('false')) {
            await this.prevArrowBtn.click()
            sliderIndex--
            this.logger.log(`Clicking left carousel to slide #${sliderIndex}`)
            await browser.pause(1000) // Pause to account for carousel animations
            await this.validateSlideSelected(sliderIndex, this.getSliderItemByIndex(sliderIndex))
        }
    }

    async validateSlideSelected(index, elem) {
        // Check if current slide we are on is selected
        await browser.addStep(`Verifying slide number ${index} is selected`, await (await elem.getAttribute('data-testid')).includes('selected'))
    }

    async validateCarouselState(currentIndex) {
        await this.validateSlideState(currentIndex)
    }
}

module.exports = SharedCarouselHelper
