/**
 * @author rmengarda
 * @date 05-16-2025
*/

const BasePage = require('../../dotcom_base_page.js')
const HomeEquityLoanICBHero = require('./home_equity_loan_icb_hero_page.js')
const HomeEquityLoanICBTrustMarkers = require('./home_equity_loan_icb_trust_markers_page.js')
const HomeEquityLoanICBValuePropsTop = require('./home_equity_loan_icb_value_props_top_page.js')
const HomeEquityLoanICBValuePropsBottom = require('./home_equity_loan_icb_value_props_bottom_page.js')
const HomeEquityLoanICBProductDetails = require('./home_equity_loan_icb_product_details_page.js')
const HomeEquityLoanICBTrustpilot = require('./home_equity_loan_icb_trustpilot_page.js')
const HomeEquityLoanICBVideoSection = require('./home_equity_loan_icb_video_section_page.js')
const HomeEquityLoanICBFAQ = require('./home_equity_loan_icb_faq_page.js')
const HomeEquityLoanICBProductCards = require('./home_equity_loan_icb_product_cards_page.js')
const HomeEquityLoanICBArticlesCarousel = require('./home_equity_loan_icb_articles_carousel_page.js')
const HomeEquityLoanICBCloser = require('./home_equity_loan_icb_closer_page.js')

class HomeEquityLoanICB extends BasePage {
    get pagePath() { return '/l/home-equity-loan-icb' }
    get pageInfo() {
        return {
            title: 'HOME LOANS: Home Equity Loans & HELOC (Apply FREE)' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.hero = new HomeEquityLoanICBHero()
        this.trustMarkers = new HomeEquityLoanICBTrustMarkers()
        this.valuePropsTop = new HomeEquityLoanICBValuePropsTop()
        this.valuePropsBottom = new HomeEquityLoanICBValuePropsBottom()
        this.productDetails = new HomeEquityLoanICBProductDetails()
        this.trustpilot = new HomeEquityLoanICBTrustpilot()
        this.videoSection = new HomeEquityLoanICBVideoSection()
        this.faq = new HomeEquityLoanICBFAQ()
        this.productCards = new HomeEquityLoanICBProductCards()
        this.articlesCarousel = new HomeEquityLoanICBArticlesCarousel()
        this.closer = new HomeEquityLoanICBCloser()
    }

    async validateStaticContent() {
        const sections = [
            this.hero,
            this.trustMarkers,
            this.valuePropsTop,
            this.valuePropsBottom,
            this.productDetails,
            this.trustpilot,
            this.videoSection,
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
            this.valuePropsBottom,
            this.productDetails,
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

module.exports = HomeEquityLoanICB