/**
 * @author mhuang
 * @date 10-06-23
*/

const DotcomBasePage = require('../../dotcom_base_page.js')
const ARHowFaq = require('./ar_how_faq_page.js')
const ARHowHeroV2 = require('./ar_how_heroV2_page.js')
const ARHowMoreResourcesCarousel = require('./ar_how_more_resources_carousel_page.js')
const ARHowProductDetails = require('./ar_how_product_details_page.js')
const ARHowTestimonialsCarouselV2 = require('./ar_how_testimonals_carouselV2_page.js')
const ARHowTrustMarkers = require('./ar_how_trustmarkers_page.js')

class AchieveResolutionHow extends DotcomBasePage {
    get pagePath() { return '/debt-relief/how-achieve-debt-relief-works' }

    get pageInfo() {
        return {
            title: 'Achieve Debt Relief - How' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.heroV2 = new ARHowHeroV2()
        this.trustMarkers = new ARHowTrustMarkers()
        this.productDetails = new ARHowProductDetails()
        this.testimonialsCarouselV2 = new ARHowTestimonialsCarouselV2()
        this.faq = new ARHowFaq()
        this.moreResourcesCarousel = new ARHowMoreResourcesCarousel()
    }

    async isDisplayed() {
        await this.heroV2.isSectionDisplayed()
    }

    async validateStaticContent() {
        const sections = [
            this.heroV2,
            this.trustMarkers,
            this.productDetails,
            this.testimonialsCarouselV2,
            this.faq,
            this.moreResourcesCarousel
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.heroV2,
            this.productDetails,
            this.testimonialsCarouselV2,
            this.moreResourcesCarousel
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await this.isDisplayed()
            await section.validateCTA()
        }
    }

    async validateStickyTabs() {
        await this.productDetails.validateStickyTabsScrollBehavior()
    }
}

module.exports = AchieveResolutionHow