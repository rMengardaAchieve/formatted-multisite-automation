/**
 * @author mhuang
 * @date 09-17-2024
*/

const BasePage = require('../dotcom_base_page.js')
const ArticleHero = require('./articles_hero_page.js')
class ArticlesPage extends BasePage {
    get pagePath() { return '/learn' }
    get pageInfo() {
        return {
            title: 'Achieve personal finance articles and blogs' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.articleHero = new ArticleHero()
        // this.articlesProductCardSection = new ArticlesProductCard()
        // this.articlesCloserSection = new ArticlesCloserStatement()
        // this.sharedBlogGrid = new SharedBlogGrid()
    }

    async isDisplayed() {
        await this.articleHero.isDisplayed()
    }

    async validateArticlesStaticContent() {
        const sections = [
            // this.articlesHeroSection,
            // this.articlesProductCardSection,
            // this.articlesCloserSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            // this.articlesProductCardSection,
            // this.articlesCloserSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }

    async validateArticleLinks() {
        // await this.sharedBlogGrid.validateArticles()
    }

    async validateCssStyle() {
        const sections = [
            this.articleHero
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateSectionStyle()
        }
    }
}

module.exports = ArticlesPage