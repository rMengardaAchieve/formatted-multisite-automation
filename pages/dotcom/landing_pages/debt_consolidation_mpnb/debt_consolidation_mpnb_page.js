/**
 * @author rmengarda
 * @date 05-16-2025
*/

const BasePage = require('../../dotcom_base_page.js')
const DebtConsolidationMPNBSlider = require('./debt_consolidation_mpnb_slider_page.js')
const DebtConsolidationMPNBTrustMarkers = require('./debt_consolidation_mpnb_trust_markers_page.js')
const DebtConsolidationMPNBTrustpilotCarousel = require('./debt_consolidation_mpnb_trustpilot_carousel_page.js')
const DebtResolutionMPNBCloserStatement = require('./debt_consolidation_mpnb_closer_statement_page.js')

class DebtConsolidationMPNB extends BasePage {
    get pagePath() { return '/l/debt-consolidation-mpnb' }
    get pageInfo() {
        return {
            title: 'Debt Consolidation - Top Rated Provider' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.slider = new DebtConsolidationMPNBSlider()
        this.trustMarkers = new DebtConsolidationMPNBTrustMarkers()
        this.trustpilotCarousel = new DebtConsolidationMPNBTrustpilotCarousel()
        this.closer = new DebtResolutionMPNBCloserStatement()
    }

    async validateStaticContent() {
        const sections = [
            this.slider,
            this.trustMarkers,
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

module.exports = DebtConsolidationMPNB