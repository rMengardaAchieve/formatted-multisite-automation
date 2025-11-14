/**
 * @author drodriguez
 * @date 10-30-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const utils = require('../../../../../utils/utils')

class FDRValuePropsComponent {

    get section() { return $('(//section[@data-testid="ValueProps_section"])[1]') }

    get eyebrow() { return this.section.$('[data-testid="title-divider-eyebrow"]') }
    get title() { return this.section.$('[data-testid="title-divider-title"]') }
    get subtitle() { return this.section.$('[data-testid="title-divider-subtitle"]') }
    get cardsContainer() { return this.section.$('.//div[contains(@data-testid, "value-prop-grid-card-container")]') }
    get cards() { return this.cardsContainer.$$('[data-testid="card-container"]') }
    get buttonLocator() { return this.section.$('.//button[contains(@data-testid, "value-prop-button")]') }
    get buttonText() { return this.section.$('.//button[contains(@data-testid, "value-prop-button")]/p') }

    getCardTitleByIndex(index) { return this.cardsContainer.$(`[data-item-id="${index}"] [data-testid="card-title"]`) }
    getCardSubtitleByIndex(index) { return this.cardsContainer.$(`[data-item-id="${index}"] [data-testid="card-subtitle"]`) }

    //Methods
    async componentIsDisplayed() {
        await this.section.waitForExist()
        await this.section.waitForDisplayed()

        await (await this.section).scrollIntoView({ block: 'center' })
    }

    async validateContent() {
        logger.log('Validating content on Value Props Section')

        await browser.waitForPageToLoad()
        await this.componentIsDisplayed()

        await this.eyebrow.validateText((await this.getEyebrowText()).toUpperCase())
        await this.title.validateText(await this.getTitleText())
        await this.subtitle.validateText(utils.normalizeStrForSpaceAndBreak(await this.getSubtitleText()))

        await browser.addStep(
            `Validating cards grid length is equal to ${(await this.cards).length}`,
            (await this.cards).length === (await this.getGrid()).length
        )

        // Verifying each card
        const gridData = await this.getGrid()
        for (const [index] of (await this.cards).entries()) {
            await (await this.getCardTitleByIndex(index)).validateText(gridData[index].cardTitle)
            await (await this.getCardSubtitleByIndex(index)).validateText(utils.replaceMultisiteVars(gridData[index].cardText))
        }

        // Verifying CTA content
        if (await (await this.buttonText).isExisting()) {
            await (await this.buttonText).validateText((await this.getButton()).text)
        }

    }

}

module.exports = FDRValuePropsComponent