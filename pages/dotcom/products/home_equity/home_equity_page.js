/**
 * @author drodriguezFDR
 * @date 07-13-2022
*/

//Pages imports
const BasePage = require('../../dotcom_base_page.js')
const HomeEquityLoanCloser = require('./home_equity_loan_ar_closer_section.js')
const HomeEquityLoanArticlesCarousel = require('./home_equity_loan_articles_carousel_section.js')
const HomeEquityLoanHero = require('./home_equity_loan_hero_section.js')
const HomeEquityLoanProductDetails = require('./home_equity_loan_product_details_section.js')
const HomeEquityLoanTrustMarkers = require('./home_equity_loan_trustmarkers_section.js')
const HomeEquityLoanTrustPilot = require('./home_equity_loan_trustpilot_section.js')
const FaqPage = require('./section_faq_page.js')
const ProductCards = require('./section_product_cards_page')
const ValueProps1 = require('./section_value_props1_page.js')
const ValueProps2 = require('./section_value_props2_page.js')

class HomeEquityPage extends BasePage {

    constructor() {
        super()
        this.hero = new HomeEquityLoanHero()
        this.trustMarkers = new HomeEquityLoanTrustMarkers()
        this.valueProps1Section = new ValueProps1()
        this.productDetails = new HomeEquityLoanProductDetails()
        this.trustPilot = new HomeEquityLoanTrustPilot()
        this.valueProps2Section = new ValueProps2()
        this.faqSection = new FaqPage()
        this.productCardsSection = new ProductCards()
        this.articlesCarousel = new HomeEquityLoanArticlesCarousel()
        this.ARCloserSection = new HomeEquityLoanCloser()
    }

    get pagePath() { return '/home-equity-loan' }
    get pageInfo() {
        return {
            title: 'HOME EQUITY LOANS & HELOC (Apply FREE today!)' + this.titleSuffix
        }
    }

    //Method
    async isDisplayed() {
        await this.faqSection.isDisplayed()
    }

    async validateStaticContent() {
        const sections = [
            this.hero,
            this.trustMarkers,
            this.valueProps1Section,
            this.productDetails,
            this.trustPilot,
            this.valueProps2Section,
            this.faqSection,
            this.productCardsSection,
            this.articlesCarousel,
            this.ARCloserSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCssStyle() {
        const sections = [
            this.faqSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateSectionStyle()
        }
    }

    async validatePageCTA() {
        const sections = [
            // this.headerComponent,
            this.hero,
            this.valueProps1Section,
            this.productDetails,
            this.valueProps2Section,
            this.faqSection,
            this.productCardsSection,
            this.ARCloserSection,
            this.ARCloserSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await this.isDisplayed()
            await section.validateCTA()
        }
    }
}

module.exports = HomeEquityPage