/**
 * @author mhuang
 * @date 01-06-2023
*/

const BasePage = require('../dotcom_base_page.js')
const CorporateBlogHero = require('./corporate_blog_hero_page.js')
// const CorporateBlogProductCards = require('./corporate_blog_card_page.js')
const CorporateBlogCloser = require('./corporate_blog_closer_page.js')
const SharedBlogGrid = require('../shared_components/deprecated_shared_blog_grid.js')

class CorporateBlogPage extends BasePage {
    get pagePath() { return '/about/blog' }
    get pageInfo() {
        return {
            title: 'Achieve Blog' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.corporateBlogHeroSection = new CorporateBlogHero()
        // Temporarily disabled since product cards are removed from Corporate Blog Page
        // this.corporateBlogProductCardsSection = new CorporateBlogProductCards()
        this.corporateBlogCloserSection = new CorporateBlogCloser()
        this.sharedBlogGrid = new SharedBlogGrid()
    }

    async isDisplayed() {
        await this.corporateBlogHeroSection.isDisplayed()
    }

    async validateStaticContent() {
        const sections = [
            this.corporateBlogHeroSection,
            // Temporarily disabled since product cards are removed from Corporate Blog Page
            // this.corporateBlogProductCardsSection,
            this.corporateBlogCloserSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            // Temporarily disabled since product cards are removed from Corporate Blog Page
            // this.corporateBlogProductCardsSection,
            this.corporateBlogCloserSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }

    async validateCssStyle() {
        const sections = [
            this.corporateBlogHeroSection,
            // Temporarily disabled since product cards are removed from Corporate Blog Page
            // this.corporateBlogProductCardsSection,
            this.corporateBlogCloserSection,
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

module.exports = CorporateBlogPage