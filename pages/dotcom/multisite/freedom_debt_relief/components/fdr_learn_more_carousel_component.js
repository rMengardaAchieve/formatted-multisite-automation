/**
 * @author drodriguez
 * @date 10-30-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')

class FDRLearnMoreCarouselComponent {

    get section() {
        return $('(//div[@data-testid="home-more-resources-carousel-container"])[1]/ancestor::section[1]')
    }

    get carouselContainer() {
        return this.section.$('[data-testid="home-more-resources-carousel-container"]')
    }

    get slideEyebrows() { return this.carouselContainer.$$('[data-testid="home-more-resources-carousel-lead-text"]') }
    get slideTitles() { return this.carouselContainer.$$('p[data-testid="home-more-resources-carousel-heading-text"]') }

    //Methods
    async componentIsDisplayed() {
        await this.section.waitForExist()
        await this.section.waitForDisplayed()

        await (await this.section).scrollIntoView({ block: 'center' })
    }

    async validateContent() {
        logger.log('Validating content on Learn More Carousel Section')

        await browser.waitForPageToLoad()
        await this.componentIsDisplayed()

        const carouselContent = await this.getCarouselContent()

        const eyebrows = await this.slideEyebrows
        const titles = await this.slideTitles

        for (let i = 0; i < carouselContent.length; i++) {
            await eyebrows[i].validateText(carouselContent[i].cardText0)
            await titles[i].validateText(carouselContent[i].cardText1)
        }
    }
}

module.exports = FDRLearnMoreCarouselComponent