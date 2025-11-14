/**
 * @author rmengarda
 * @date 05-16-2025
*/

const BasePage = require('../../dotcom_base_page.js')
const PartnerFormRegisterForm = require('./partner_form_register_form_page.js')
const PartnerFormTrustMarkers = require('./partner_form_trust_markers_page.js')
const PartnerFormValueProps = require('./partner_form_value_props_page.js')

class DebtResolution extends BasePage {
    get pagePath() { return '/l/partner-form' }
    get pageInfo() {
        return {
            title: 'Partners Register Form' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.trustmarkers = new PartnerFormTrustMarkers()
        this.valueProps = new PartnerFormValueProps()
        this.form = new PartnerFormRegisterForm()
    }

    async validateStaticContent() {
        const sections = [
            this.trustmarkers,
            this.valueProps,
            this.form,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.form,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }
}

module.exports = DebtResolution