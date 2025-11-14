/**
 * @author rmengarda
 * @date 05-16-2025
*/

const BasePage = require('../../dotcom_base_page.js')
const HomeEquityLoanPerkspotHero = require('./home_equity_loan_perkspot_hero_page.js')
const HomeEquityLoanPerkspotTrustMarkers = require('./home_equity_loan_perkspot_trust_markers_page.js')
const HomeEquityLoanPerkspotValuePropsTop = require('./home_equity_loan_perkspot_value_props_top_page.js')
const HomeEquityLoanPerkspotProductDetails = require('./home_equity_loan_perkspot_product_details_page.js')
const HomeEquityLoanPerkspotTrustpilot = require('./home_equity_loan_perkspot_trustpilot_page.js')
const HomeEquityLoanPerkspotVideoSection = require('./home_equity_loan_perkspot_video_section_page.js')
const HomeEquityLoanPerkspotValuePropsBottom = require('./home_equity_loan_perkspot_value_props_bottom_page.js')
const HomeEquityLoanPerkspotFAQ = require('./home_equity_loan_perkspot_faq_page.js')
const HomeEquityLoanPerkspotProductCards = require('./home_equity_loan_perkspot_product_cards_page.js')
const HomeEquityLoanPerkspotArticlesCarousel = require('./home_equity_loan_perkspot_articles_carousel_page.js')
const HomeEquityLoanPerkspotCloser = require('./home_equity_loan_perkspot_closer_page.js')

class HomeEquityLoanPerkspot extends BasePage {
    get pagePath() { return '/l/home-equity-loan-perkspot' }
    get pageInfo() {
        return {
            title: 'HOME LOANS: Home Equity Loans & HELOC (Apply FREE today!)' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.hero = new HomeEquityLoanPerkspotHero()
        this.trustMarkers = new HomeEquityLoanPerkspotTrustMarkers()
        this.valuePropsTop = new HomeEquityLoanPerkspotValuePropsTop()
        this.productDetails = new HomeEquityLoanPerkspotProductDetails()
        this.trustpilot = new HomeEquityLoanPerkspotTrustpilot()
        this.videoSection = new HomeEquityLoanPerkspotVideoSection()
        this.valuePropsBottom = new HomeEquityLoanPerkspotValuePropsBottom()
        this.faq = new HomeEquityLoanPerkspotFAQ()
        this.productCards = new HomeEquityLoanPerkspotProductCards()
        this.articlesCarousel = new HomeEquityLoanPerkspotArticlesCarousel()
        this.closer = new HomeEquityLoanPerkspotCloser()
    }

    async validateStaticContent() {
        const sections = [
            this.hero,
            this.trustMarkers,
            this.valuePropsTop,
            this.productDetails,
            this.trustpilot,
            this.videoSection,
            this.valuePropsBottom,
            this.faq,
            this.productCards,
            this.articlesCarousel,
            this.closer,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.hero,
            this.valuePropsTop,
            this.productDetails,
            this.valuePropsBottom,
            this.faq,
            this.productCards,
            this.closer,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }
}

module.exports = HomeEquityLoanPerkspot