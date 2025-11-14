/**
 * @author drodriguezFDR
 * @date 08-26-2022
*/

const BasePage = require('../../dotcom_base_page.js')
const MillionsBillions = require('./millions_billions_page.js')
const PressHero = require('./press_hero_page.js')
const PressCarousel = require('../../home/hp8_more_resources_page.js')
const ProductCards = require('./product_cards_page.js')
const PressGrid = require('./press_room_grid_page.js')
class PressPage extends BasePage {

    constructor() {
        super()
        this.pressHeroSection = new PressHero()
        this.millionsBillionsSection = new MillionsBillions()
        this.productCardsSection = new ProductCards()
        this.pressCarouselSection = new PressCarousel()
        this.pressGridSection = new PressGrid()
    }

    get pagePath() { return '/about-achieve/press' }
    get pageInfo() {
        return {
            title: 'Press Room' + this.titleSuffix
        }
    }

    //Methods
    async isDisplayed() {
        await this.pressHeroSection.isDisplayed()
    }

    async validateStaticContent() {
        const sections = [
            this.pressHeroSection,
            this.millionsBillionsSection,
            this.productCardsSection
            // This section is currently commented out until devs add in data-testids for all the text tags in this carousel
            // this.pressCarouselSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCssStyle() {
        const sections = [
            this.millionsBillionsSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateSectionStyle()
        }
    }

    async validatePageCTA() {
        const sections = [
            this.headerComponent
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }

    async validateNewsArticleOpeningBehavior() {
        await this.pressGridSection.isDisplayed()
        await this.pressGridSection.validateOpenBehavior()
    }

    async validateArticleLinks() {
        await this.pressGridSection.validateArticles()
    }
}

module.exports = PressPage