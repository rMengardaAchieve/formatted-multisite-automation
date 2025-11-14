/**
 * @author rmengarda
 * @date 05-16-2025
*/

const BasePage = require('../../dotcom_base_page.js')
const DebtConsolidationNBSlider = require('./debt_consolidation_nb_slider_page.js')
const DebtConsolidationNBTrustMarkers = require('./debt_consolidation_nb_trust_markers_page.js')
const DebtConsolidationNBTrustpilotCarousel = require('./debt_consolidation_nb_trustpilot_carousel_page.js')
const DebtResolutionNBCloserStatement = require('./debt_consolidation_nb_closer_statement_page.js')

class DebtConsolidationNB extends BasePage {
    get pagePath() { return '/l/debt-consolidation-nb' }
    get pageInfo() {
        return {
            title: 'Debt Consolidation - Top Rated Provider' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.slider = new DebtConsolidationNBSlider()
        this.trustMarkers = new DebtConsolidationNBTrustMarkers()
        this.trustpilotCarousel = new DebtConsolidationNBTrustpilotCarousel()
        this.closer = new DebtResolutionNBCloserStatement()
    }

    async pageIsDisplayed() {
        await this.slider.isSectionDisplayed()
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
            await this.pageIsDisplayed()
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

module.exports = DebtConsolidationNB