/**
 * @author mhuang
 * @date 02-27-2023
*/

const BasePage = require('../dotcom_base_page.js')
const PartnersForm = require('./partners_contact_form_page.js')
const PartnersHero = require('./partners_hero_page.js')
const PartnersLogoCarousel = require('./partners_logo_carousel_page.js')
const PartnersProductCards = require('./partners_product_cards_page.js')
const PartnersTrustMarkers = require('./partners_trust_section_page.js')

class PartnersPage extends BasePage {
    get pagePath() { return '/about/partners' }
    get pageInfo() {
        return {
            title: 'Partners' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.partnersHero = new PartnersHero()
        this.partnersTrustMarkers = new PartnersTrustMarkers()
        this.partnersProductCards = new PartnersProductCards()
        this.partnersForm = new PartnersForm()
        this.partnersLogoCarousel = new PartnersLogoCarousel()
    }

    async validateStaticContent() {
        const sections = [
            this.partnersHero,
            this.partnersTrustMarkers,
            this.partnersProductCards,
            this.partnersForm,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.partnersProductCards,
            this.partnersLogoCarousel,
            this.partnersHero,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }
}

module.exports = PartnersPage