/**
 * @author mhuang
 * @date 06-09-23
*/

const BasePage = require('../dotcom_base_page.js')
const DebtConsolidationArticlesCarousel = require('./debt_consolidation_articles_carousel_page.js')
const DebtConsolidationBasics = require('./debt_consolidation_basics_page.js')
const DebtConsolidationFaq = require('./debt_consolidation_faq_page.js')
const DebtConsolidationHero = require('./debt_consolidation_hero_page.js')
const DebtConsolidationProductDetails = require('./debt_consolidation_product_details_page.js')
const DebtConsolidationSkinnyForm = require('./debt_consolidation_skinny_form_page.js')
const DebtConslidationTestimonialsCarouselV2 = require('./debt_consolidation_testimonials_carousel_v2_page.js')
const DebtConsolidationTrustMarkers = require('./debt_consolidation_trust_markers_page.js')
const DebtConsolidationValueProps1 = require('./debt_consolidation_value_props1_page.js')
const DebtConsolidationValueProps2 = require('./debt_consolidation_value_props2_page.js')

class DebtConsolidationPage extends BasePage {
    get pagePath() { return '/debt-consolidation' }
    get pageInfo() {
        return {
            title: 'DEBT CONSOLIDATION: Debt Consolidation Loans (Apply FREE!)' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.hero = new DebtConsolidationHero()
        this.trustMarkers = new DebtConsolidationTrustMarkers()
        this.valueProps1 = new DebtConsolidationValueProps1()
        this.productDetails = new DebtConsolidationProductDetails()
        this.skinnyForm = new DebtConsolidationSkinnyForm()
        this.testimonialsCarouselV2 = new DebtConslidationTestimonialsCarouselV2()
        this.valueProps2 = new DebtConsolidationValueProps2()
        this.articlesCarousel = new DebtConsolidationArticlesCarousel()
        this.basics = new DebtConsolidationBasics()
        this.faq = new DebtConsolidationFaq()
    }

    async pageIsDisplayed() {
        await this.valueProps1.isComponentDisplayed()
        await this.faq.isDisplayed()
    }

    async validateStaticContent() {
        const sections = [
            this.hero,
            this.trustMarkers,
            this.valueProps1,
            this.productDetails,
            this.skinnyForm,
            this.testimonialsCarouselV2,
            this.valueProps2,
            this.articlesCarousel,
            this.faq,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.hero,
            this.valueProps1,
            this.productDetails,
            this.skinnyForm,
            this.testimonialsCarouselV2,
            this.valueProps2,
            this.articlesCarousel,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await this.pageIsDisplayed()
            await section.validateCTA()
        }
    }

    async validateStickyTabs() {
        const sections = [
            this.productDetails,
            this.basics,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateStickyTabsScrollBehavior()
        }
    }
}

module.exports = DebtConsolidationPage