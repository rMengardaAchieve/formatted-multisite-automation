/**
 * @author mhuang
 * @date 10-06-23
*/

const DotcomBasePage = require('../../dotcom_base_page.js')
const ARWhyHeroV2 = require('./ar_why_heroV2_page.js')
const ARWhyMoreResourcesCarousel = require('./ar_why_more_resources_carousel_page.js')
const ARWhyProductDetails = require('./ar_why_product_details_page.js')
const ARWhyTestimonialsCarouselV2 = require('./ar_why_testimonials_carouselV2_page.js')
const ARWhyTrustMarkers = require('./ar_why_trustmarkers_page.js')
const ARWhyValueProps = require('./ar_why_value_props_page.js')

class AchieveResolutionWhy extends DotcomBasePage {
    get pagePath() { return '/debt-relief/why-choose-achieve-debt-relief' }
    get pageInfo() {
        return {
            title: 'Achieve Debt Relief - Why' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.heroV2 = new ARWhyHeroV2()
        this.trustMarkers = new ARWhyTrustMarkers()
        this.valueProps = new ARWhyValueProps()
        this.testimonialsCarouselV2 = new ARWhyTestimonialsCarouselV2()
        this.productDetails = new ARWhyProductDetails()
        this.moreResourcesCarousel = new ARWhyMoreResourcesCarousel()
    }

    async pageIsDisplayed() {
        await this.heroV2.isSectionDisplayed()
    }

    async validateStaticContent() {
        const sections = [
            this.heroV2,
            this.trustMarkers,
            this.valueProps,
            this.testimonialsCarouselV2,
            this.productDetails,
            this.moreResourcesCarousel,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.heroV2,
            this.valueProps,
            this.productDetails,
            this.moreResourcesCarousel,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }
}

module.exports = AchieveResolutionWhy