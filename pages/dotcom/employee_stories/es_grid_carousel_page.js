/**
* @author mhuang
* @date 01-25-2023
*/

const BasePage = require('../dotcom_base_page.js')
const contentful = require('../../../utils/contentful.js')

class ESEmployeeGridCarouselPage extends BasePage {
    async gridTitleContent() { return await contentful.getEntryText('1NMrXqwNPMlzgEqUxphXFM') }
    async gridContent() { return await contentful.getEntryText('789V0WFr1FSikR9iZVtqmh') }

    get gridContainer() { return $('[data-testid="EmployeeStoriesGrid_section"]') }
    get gridTitle() { return $('[data-testid="employee-grid-title"]') }
    get cardTitle() { return $$('[data-testid="card-title"]') }
    get cardText() { return $$('p[data-testid="card-text"]') }
    get cardTitleCarousel() { return $$('[data-testid="home-more-resources-carousel-heading-text"]') }
    get cardTextCarousel() { return $$('[data-testid="home-more-resources-carousel-supporting-text"]') }
    get cardLink() {
        return (
            [
                $('[data-testid="See the stories >"]'),
                $('[data-testid="Visit Careers >"]'),
                $('[data-testid="Meet Us >"]')
            ]
        )
    }
    get carouselNextButton() { return $('[data-testid="home-more-resources-carousel-control-next"]') }

    async validateContent() {
        const content = await this.gridContent()
        await this.gridContainer.scrollIntoView({ block: 'center', inline: 'center' })

        let cardTitleElements
        let cardTextElements
        let cardLinkElements = this.cardLink

        if ((await browser.getWindowSize()).width >= this.cssBreakpoints.width1280) {
            cardTitleElements = await this.cardTitle
            cardTextElements = await this.cardText
        } else {
            cardTitleElements = await this.cardTitleCarousel
            cardTextElements = await this.cardTextCarousel
        }

        for (let i = 0; i < content.length; i++) {
            await cardTitleElements[i].validateText(content[i].cardTitle)
            await cardTextElements[i].validateText(content[i].cardText)
            await cardLinkElements[i].validateText(content[i].buttonContent.text)
        }
    }

    async validateCTA() {
        const content = await this.gridContent()
        await this.validateCtaButtonAndGoBack(await this.cardLink[0], content[0].buttonContent.href)
    }
}

module.exports = ESEmployeeGridCarouselPage