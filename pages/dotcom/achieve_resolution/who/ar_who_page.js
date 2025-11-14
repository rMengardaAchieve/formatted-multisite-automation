/**
 * @author mhuang
 * @date 10-06-23
*/

const DotcomBasePage = require('../../dotcom_base_page.js')
const ARWhoHeroV2 = require('./ar_who_heroV2_page.js')
const ARWhoTestimonialsCarouselV2 = require('./ar_who_testimonials_carouselV2_page.js')
const ARWhoTrustMarkers = require('./ar_who_trustmarkers_page.js')
const ARWhoValueProps = require('./ar_who_value_props_page.js')

class AchieveResolutionWho extends DotcomBasePage {
    get pagePath() { return '/debt-relief/who-achieve-debt-relief-helps' }
    get pageInfo() {
        return {
            title: 'Achieve Debt Relief - Who' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.heroV2 = new ARWhoHeroV2()
        this.trustMarkers = new ARWhoTrustMarkers()
        this.valueProps = new ARWhoValueProps()
        this.testimonialsCarouselV2 = new ARWhoTestimonialsCarouselV2()
    }

    async validateStaticContent() {
        const sections = [
            this.heroV2,
            this.trustMarkers,
            this.valueProps,
            this.testimonialsCarouselV2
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
            this.testimonialsCarouselV2,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }
}

module.exports = AchieveResolutionWho