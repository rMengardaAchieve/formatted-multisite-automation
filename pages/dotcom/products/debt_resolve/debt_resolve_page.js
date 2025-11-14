/**
 * @author drodriguezFDR
 * @date 07-13-2022
*/

//Pages imports
const BasePage = require('../../dotcom_base_page.js')
const ResolveDebtHero = require('./debt_resolve_hero_section.js')
const ResolveDebtProductDetails = require('./debt_resolve_product_details_section.js')
const ResolveDebtTrustMarkers = require('./debt_resolve_trustmarkers_section.js')
const ResolveDebtTrustPilot = require('./debt_resolve_trustpilot_section.js')
const ResolveDebtValuePropsOne = require('./debt_resolve_value_props1_page.js')
const ResolveDebtTestimonialsCarousel = require('./debt_resolve_testimonials_carousel_section.js')
const ResolveDebtValuePropsTwo = require('./debt_resolve_value_props2_section.js')
const ResolveDebtFaq = require('./debt_resolve_faq_section.js')
const ResolveDebtArticlesCarousel = require('./debt_resolve_articles_carousel_section.js')
const ResolveDebtProductCards = require('./debt_resolve_product_cards_section.js')
const ResolveDebtCloser = require('./debt_resolve_closer_section.js')

class DebtResolvePage extends BasePage {

    constructor() {
        super()
        this.hero = new ResolveDebtHero()
        this.trustMarkers = new ResolveDebtTrustMarkers()
        this.valueProps1 = new ResolveDebtValuePropsOne()
        this.productDetails = new ResolveDebtProductDetails()
        this.trustPilot = new ResolveDebtTrustPilot()
        this.testimonialsCarousel = new ResolveDebtTestimonialsCarousel()
        this.valueProps2 = new ResolveDebtValuePropsTwo()
        this.faq = new ResolveDebtFaq()
        this.articlesCarousel = new ResolveDebtArticlesCarousel()
        this.productCards = new ResolveDebtProductCards()
        this.closer = new ResolveDebtCloser()
    }

    get pagePath() {
        return '/debt-relief'
    }

    get pageInfo() {
        return {
            title: 'DEBT RELIEF (Resolve Your Debt, Apply FREE!)' + this.titleSuffix
        }
    }

    //Method
    async isDisplayed() {
        await this.faq.isDisplayed()
    }

    async validateStaticContent() {
        const sections = [
            this.hero,
            this.trustMarkers,
            this.valueProps1,
            this.productDetails,
            this.trustPilot,
            this.testimonialsCarousel,
            this.valueProps2,
            this.faq,
            this.articlesCarousel,
            this.productCards,
            this.closer,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validatePageCTA() {
        const sections = [
            this.hero,
            this.valueProps1,
            this.productDetails,
            this.testimonialsCarousel,
            this.valueProps2,
            this.faq,
            this.articlesCarousel,
            this.productCards,
            this.closer
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await this.isDisplayed()
            await section.validateCTA()
        }
    }

    async validateCssStyle() {
        const sections = [
            this.trustMarkers,
        ]
        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateSectionStyle()
        }
    }
}

module.exports = DebtResolvePage