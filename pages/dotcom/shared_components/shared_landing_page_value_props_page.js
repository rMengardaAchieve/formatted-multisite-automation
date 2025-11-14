/**
* @author rmengarda
* @date 05-19-2025
*/

const BasePage = require('../dotcom_base_page.js')
class LandingPageValueProps extends BasePage {
    get componentName() { return 'SharedLandingPageValueProps' }

    constructor(index = 0) {
        super()
        this.index = index
    }
    get section() { return $$('section[data-testid="ValueProps_section"]')[this.index] }
    get title() { return this.section.$('[data-testid="title-divider-title"]') }
    get cards() { return this.section.$$('[data-testid="card-container"]') }
    get cardTitles() { return this.section.$$('[data-testid="card-title"]') }
    get cardTexts() { return this.section.$$('[data-testid="card-subtitle"]:not(sup)') }

    async isSectionDisplayed() {
        await this.section.waitForDisplayed()
    }

    async validateTitle() {
        await this.title.scrollIntoView({ block: 'center' })
        await this.title.validateText(await this.getTitleContent())
    }

    async validateCards() {
        let sectionContent = await this.getSectionContent()
        const cardsArray = await this.cards
        await browser.addStep(
            `Validating section cards length is equal to ${sectionContent.length}`,
            sectionContent.length
            ===
            cardsArray.length)
        for (const [index] of (await this.cards).entries()) {
            await this.cardTitles[index].validateText(sectionContent[index].cardTitle)
            await this.cardTexts[index].validateText(sectionContent[index].cardText)
        }
    }

    async validateContent() {
        await this.isSectionDisplayed()
        await this.validateTitle()
        await this.validateCards()
    }
}

module.exports = LandingPageValueProps