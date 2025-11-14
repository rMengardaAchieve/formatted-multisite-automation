/**
* @author mhuang
* @date 02-07-2023
*/

const BasePage = require('../dotcom_base_page.js')
const contentful = require('../../../utils/contentful.js')

class MoloBenefits extends BasePage {
    // contentful db
    async gridContent() { return contentful.getEntryText('2Aiv8dK9VWjw4HJaMrocuW') }

    // element selectors
    get gridCards() { return $$('[data-testid="card-value-prop-card-info"]') }
    get gridCardTitles() { return $$('[data-testid="card-value-prop-card-info"] h3') }
    get gridCardTexts() { return $$('[data-testid="card-subtitle"]') }

    get carouselCards() { return $$('[data-testid="carousel-container-item"]') }
    get carouselCardTitles() { return $$('[data-testid="carousel-container-item"] h3') }
    get carouselCardTexts() { return $$('[data-testid="carousel-container-item"] p') }

    async validateContent() {
        let content = await this.gridContent()

        let cardContainer, cardTitles, cardTexts

        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1024) {
            cardContainer = await this.gridCards
            cardTitles = await this.gridCardTitles
            cardTexts = await this.gridCardTexts
        } else {
            cardContainer = await this.carouselCards
            cardTitles = await this.carouselCardTitles
            cardTexts = await this.carouselCardTexts
        }

        for (const [index, map] of content.entries()) {
            await cardContainer[index].scrollIntoView()
            await cardTitles[index].validateText(map.cardTitle)
            await cardTexts[index].validateText(map.cardText)
        }
    }
}

module.exports = MoloBenefits