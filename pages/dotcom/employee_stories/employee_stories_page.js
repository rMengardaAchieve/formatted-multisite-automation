/**
 * @author mhuang
 * @date 01-25-2023
*/

const BasePage = require('../dotcom_base_page.js')
const ESHero = require('./es_hero_page.js')
const ESTestimonals = require('./es_testimonials_page.js')
const ESPolaroids = require('./es_polaroids_page.js')
const ESStoryBlocks = require('./es_story_blocks_page.js')
const ESEmployeeGridCarousel = require('./es_grid_carousel_page.js')
const ESCloser = require('./es_closer_page.js')
class EmployeeStoriesPage extends BasePage {
    get pagePath() { return '/about/employee-stories' }
    get pageInfo() {
        return {
            title: 'Employee Stories' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.ESHero = new ESHero()
        this.ESPolaroids = new ESPolaroids()
        this.ESStoryBlocks = new ESStoryBlocks()
        this.ESTestimonals = new ESTestimonals()
        this.ESEmployeeGridCarousel = new ESEmployeeGridCarousel()
        this.ESCloser = new ESCloser()
    }

    async isDisplayed() {
        await this.ESPolaroids.isDisplayed()
    }

    async validateStaticContent() {
        const sections = [
            this.ESPolaroids,
            this.ESStoryBlocks,
            this.ESTestimonals,
            this.ESEmployeeGridCarousel,
            this.ESCloser
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.ESEmployeeGridCarousel,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }
    // Uncommented for future PR for CSS Tests
    /*
    async validateCssStyle() {
        const sections = [
            
        ]

        for (const section of sections) {
            await section.validateSectionStyle()
        }
    }
    */
}

module.exports = EmployeeStoriesPage