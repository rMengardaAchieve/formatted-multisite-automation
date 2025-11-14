/**
 * @author rmengarda
 * @date 05-16-2025
*/

const BasePage = require('../../dotcom_base_page.js')
const DebtConsolidationMPSlider = require('./debt_consolidation_mp_slider_page.js')
const DebtConsolidationMPTrustMarkers = require('./debt_consolidation_mp_trust_markers_page.js')
const DebtConsolidationMPTrustpilotCarousel = require('./debt_consolidation_mp_trustpilot_carousel_page.js')
const DebtResolutionMPCloserStatement = require('./debt_consolidation_mp_closer_statement_page.js')

class DebtConsolidationMP extends BasePage {
    get pagePath() { return '/l/debt-consolidation-mp' }
    get pageInfo() {
        return {
            title: 'Debt Consolidation - Top Rated Provider' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.slider = new DebtConsolidationMPSlider()
        this.trustMarkers = new DebtConsolidationMPTrustMarkers()
        this.trustpilotCarousel = new DebtConsolidationMPTrustpilotCarousel()
        this.closer = new DebtResolutionMPCloserStatement()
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

module.exports = DebtConsolidationMP