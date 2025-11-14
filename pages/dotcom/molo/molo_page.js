/**
 * @author mhuang
 * @date 02-07-2023
*/

const BasePage = require('../dotcom_base_page.js')
const MoloBenefits = require('./molo_benefits_grid_page.js')
const MoloCloser = require('./molo_closer_page.js')
const MoloFaq = require('./molo_faqs_page.js')
const MoloHero = require('./molo_hero_page.js')
const MoloProductDetails = require('./molo_product_details_page.js')
const MoloTrustMarkers = require('./molo_trust_markers_page.js')

class MoloPage extends BasePage {
    get pagePath() { return '/molo-app' }
    get pageInfo() {
        return {
            title: 'MOLO Money App - PAY OFF debt fast without skimping' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.moloHero = new MoloHero()
        this.moloTrustMarkers = new MoloTrustMarkers()
        this.moloProductDetails = new MoloProductDetails()
        this.moloBenefits = new MoloBenefits()
        this.moloFaq = new MoloFaq()
        this.moloCloser = new MoloCloser()
    }

    async isDisplayed() {
        await this.moloHero.isDisplayed()
    }

    async validateStaticContent() {
        const sections = [
            this.moloHero,
            this.moloTrustMarkers,
            this.moloProductDetails,
            this.moloBenefits,
            this.moloFaq,
            this.moloCloser,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.moloHero,
            this.moloCloser,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }
}

module.exports = MoloPage