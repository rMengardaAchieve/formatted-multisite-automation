/**
 * @author mhuang
 * @date 12-20-2022
*/

const BasePage = require('../../../dotcom_base_page.js')
const SharedTestimonialsCarousel = require('../../../shared_components/shared_more_resources_carousel_page.js')
const CloserStatement = require('./section_closer_statement_page.js')
const Faq = require('./section_faq_page.js')
const FullFaqHero = require('./section_full_faq_hero_page.js')

class HomeEquityFullFaqPage extends BasePage {

    constructor() {
        super()
        this.heroSection = new FullFaqHero()
        this.faqSection = new Faq()
        this.testimonialsCarouselSection = new SharedTestimonialsCarousel()
        this.closerSection = new CloserStatement()
    }

    get pagePath() { return '/home-equity-loan/frequently-asked-questions' }
    get pageInfo() {
        return {
            title: 'Home Equity Loan FAQ' + this.titleSuffix
        }
    }

    async validateStaticContent() {
        const sections = [
            this.faqSection,
            this.heroSection,
            this.closerSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCssStyle() {
        const sections = [
            this.heroSection,
            this.faqSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateSectionStyle()
        }
    }

    async validatePageCTA() {
        const sections = [
            this.heroSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }
}

module.exports = HomeEquityFullFaqPage