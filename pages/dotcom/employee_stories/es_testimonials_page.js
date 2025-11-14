/**
* @author mhuang
* @date 01-25-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedCarousel = require('../components_helper/carousel_helper_page.js')

class ESTestimonialsPage extends SharedCarousel {
    async carouselContent() { return await contentful.getEntryText('7AAzdLIfRlDpmTNwoJRw2J') }
    get carouselContainer() { return $('[data-variant="blueGradient1"]') }
    get title() { return $$('[data-testid="testimonial-carousel-item-title"]') }
    get copy() { return $$('[data-testid="testimonial-carousel-item-quote"]') }

    async validateContent() {
        const content = await this.carouselContent()
        await this.carouselContainer.scrollIntoView()

        // Allow for animations on text to appear
        await browser.pause(1500)

        for (const [index, map] of content.entries()) {
            await this.title[index].validateText(map.cardTitle)
            await this.copy[index].validateText(map.cardText0)
        }
    }
}

module.exports = ESTestimonialsPage