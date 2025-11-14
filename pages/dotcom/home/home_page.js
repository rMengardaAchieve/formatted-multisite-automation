/**
 * @author drodriguezFDR
 * @date 06-24-2022
*/

const HPHeroSlider = require('./hp1_hero_slider_page.js')
const HPMadLib = require('./hp2_madlib_page.js')
const HPUserProblem = require('./hp3_user_problem_page.js')
const HPProductCards = require('./hp4_product_cards_page.js')
const HPMillionsBillions = require('./hp5_millions_billions_page.js')
const HPPersonalizedExperience = require('./hp6_personalized_experience_page.js')
const HPTestimonialsCarousel = require('./hp7_testimonials_page.js')
const HPMoreResourcesCarousel = require('./hp8_more_resources_page.js')
const HPCloserStatement = require('./hp9_closer_statement_page.js')

const BasePage = require('../dotcom_base_page.js')

class HomePage extends BasePage {
    get pagePath() { return '/' }
    get pageInfo() {
        return {
            title: 'Achieve: Personal finance products for your financial future'
        }
    }

    constructor() {
        super()
        this.heroSliderSection = new HPHeroSlider()
        this.madLibSection = new HPMadLib()
        this.userProblemSection = new HPUserProblem()
        this.productCardsSection = new HPProductCards()
        this.millionsBillionsSection = new HPMillionsBillions()
        this.personalizedExperienceSection = new HPPersonalizedExperience()
        this.testimonialsCarousel = new HPTestimonialsCarousel()
        this.moreResourcesCarousel = new HPMoreResourcesCarousel()
        this.closerStatementSection = new HPCloserStatement()
    }

    //Methods
    async isDisplayed(sameEnv = true) {
        await browser.waitForPageToLoad()
        //sameEnv true will validate the expected URL. Some features are going to hardcoded Url so sameEnv = false will skip url validation
        if (sameEnv) await browser.addStep('Validating Home URL', await browser.getUrl() === this.baseUrl + '/')
        await this.closerStatementSection.isDisplayed()
    }

    async validateHomePageStaticContent() {
        const sections = [
            this.userProblemSection,
            this.productCardsSection,
            this.millionsBillionsSection,
            this.personalizedExperienceSection,
            this.closerStatementSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateHomePageCssStyle() {
        const sections = [
            this.userProblemSection,
            this.millionsBillionsSection,
            this.closerStatementSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateSectionStyle()
        }
    }

    async validateHomePageCTA() {
        const sections = [
            this.headerComponent,
            this.heroSliderSection,
            this.productCardsSection,
            this.personalizedExperienceSection,
            this.closerStatementSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }

    async validateCarousels() {
        const sections = [
            this.testimonialsCarousel,
            // this.moreResourcesCarousel
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCarousel()
            await this.closeAlchemerModalIfVisible()
        }

        await this.moreResourcesCarousel.validateLinks()
    }
}

module.exports = HomePage