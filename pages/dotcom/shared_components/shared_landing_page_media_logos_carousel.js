/**
* @author rmengarda
* @date 05-21-25
*/
const BasePage = require('../dotcom_base_page.js')

class SharedMediaLogosCarousel extends BasePage {

    get componentName() { return 'SharedMediaLogosCarousel' }

    // selectors
    get mediaLogosGrid() { return $$('[data-testid="multi-slider-item-image"]') }

    async validateContent() {
        const content = await this.getMediaLogosGrid()
        await browser.addStep(
            'Validating Contentful grid has same amount of items as we have on screen',
            (await this.mediaLogosGrid).length === content.length
        )
    }
}

module.exports = SharedMediaLogosCarousel