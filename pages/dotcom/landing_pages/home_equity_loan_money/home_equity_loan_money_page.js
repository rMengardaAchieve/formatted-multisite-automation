/**
 * @author rmengarda
 * @date 05-16-2025
*/

const BasePage = require('../../dotcom_base_page.js')
const HomeEquityLoanMoneyHero = require('./home_equity_loan_money_hero_page.js')
const HomeEquityLoanMoneyTrustMarkers = require('./home_equity_loan_money_trust_markers_page.js')
const HomeEquityLoanMoneyValuePropsTop = require('./home_equity_loan_money_value_props_top_page.js')
const HomeEquityLoanMoneyProductDetails = require('./home_equity_loan_money_product_details_page.js')
const HomeEquityLoanMoneyTrustpilot = require('./home_equity_loan_money_trustpilot_page.js')
const HomeEquityLoanMoneyVideoSection = require('./home_equity_loan_money_video_section_page.js')
const HomeEquityLoanMoneyValuePropsBottom = require('./home_equity_loan_money_value_props_bottom_page.js')
const HomeEquityLoanMoneyFAQ = require('./home_equity_loan_money_faq_page.js')
const HomeEquityLoanMoneyProductCards = require('./home_equity_loan_money_product_cards_page.js')
const HomeEquityLoanMoneyArticlesCarousel = require('./home_equity_loan_money_articles_carousel_page.js')
const HomeEquityLoanMoneyCloser = require('./home_equity_loan_money_closer_page.js')

class HomeEquityLoanMoney extends BasePage {
    get pagePath() { return '/l/home-equity-loan-money' }
    get pageInfo() {
        return {
            title: 'HOME EQUITY LOANS & HELOC (Apply FREE today!)' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.hero = new HomeEquityLoanMoneyHero()
        this.trustMarkers = new HomeEquityLoanMoneyTrustMarkers()
        this.valuePropsTop = new HomeEquityLoanMoneyValuePropsTop()
        this.productDetails = new HomeEquityLoanMoneyProductDetails()
        this.trustpilot = new HomeEquityLoanMoneyTrustpilot()
        this.videoSection = new HomeEquityLoanMoneyVideoSection()
        this.valuePropsBottom = new HomeEquityLoanMoneyValuePropsBottom()
        this.faq = new HomeEquityLoanMoneyFAQ()
        this.productCards = new HomeEquityLoanMoneyProductCards()
        this.articlesCarousel = new HomeEquityLoanMoneyArticlesCarousel()
        this.closer = new HomeEquityLoanMoneyCloser()
    }

    async isDisplayed() {
        await this.valuePropsTop.isComponentDisplayed()
        await this.faq.isDisplayed()
        await this.hero.isDisplayed()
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
            // Checking after each CTA verification we were back to the initial page
            await this.isDisplayed()
            await section.validateCTA()
        }
    }
}

module.exports = HomeEquityLoanMoney