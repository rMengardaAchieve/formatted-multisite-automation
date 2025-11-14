/**
 * @author rmengarda
 * @date 05-16-2025
*/

const BasePage = require('../../dotcom_base_page.js')
const DebtConsolidationSlider = require('./debt_consolidation_slider_page.js')
const DebtConsolidationMediaLogosCarousel = require('./debt_consolidation_media_logos_carousel_page.js')
const DebtConsolidationTrustpilotCarousel = require('./debt_consolidation_trustpilot_carousel_page.js')
const DebtResolutionCloserStatement = require('./debt_consolidation_closer_statement_page.js')

class DebtConsolidation extends BasePage {
    get pagePath() { return '/l/debt-consolidation' }
    get pageInfo() {
        return {
            title: 'Debt Consolidation - Top Rated Provider' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.slider = new DebtConsolidationSlider()
        this.mediaLogosCarousel = new DebtConsolidationMediaLogosCarousel()
        this.trustpilotCarousel = new DebtConsolidationTrustpilotCarousel()
        this.closer = new DebtResolutionCloserStatement()
    }

    async validateStaticContent() {
        const sections = [
            this.slider,
            this.mediaLogosCarousel,
            this.trustpilotCarousel,
            this.closer,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.slider,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }
}

module.exports = DebtConsolidation