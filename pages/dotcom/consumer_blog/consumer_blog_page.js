/**
 * @author mhuang
 * @date 01-06-2023
*/

const BasePage = require('../dotcom_base_page.js')
const ConsumerBlogHero = require('./consumer_blog_hero_page.js')
const ConsumerBlogCards = require('./consumer_blog_card_page.js')
const ConsumerBlogCloser = require('./consumer_blog_closer_page.js')
const SharedBlogGrid = require('../shared_components/deprecated_shared_blog_grid.js')
class ConsumerBlogPage extends BasePage {
    get pagePath() { return '/dollars-sense' }
    get pageInfo() {
        return {
            title: 'Dollars and Sense' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.consumerBlogHeroSection = new ConsumerBlogHero()
        this.consumerBlogCardsSection = new ConsumerBlogCards()
        this.consumerBlogCloserSection = new ConsumerBlogCloser()
        this.sharedBlogGrid = new SharedBlogGrid()
    }

    async validateStaticContent() {
        const sections = [
            this.consumerBlogHeroSection,
            this.consumerBlogCardsSection,
            this.consumerBlogCloserSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.consumerBlogCardsSection,
            this.consumerBlogCloserSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }

    async validateCssStyle() {
        const sections = [
            this.consumerBlogHeroSection,
            this.consumerBlogCardsSection,
            this.consumerBlogCloserSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateSectionStyle()
        }
    }

    async validateArticleLinks() {
        await this.sharedBlogGrid.validateArticles()
    }
}

module.exports = ConsumerBlogPage