/**
 * @author rmengarda
 * @date 05-16-2025
*/

const BasePage = require('../../dotcom_base_page.js')
const DebtResolutionHero = require('./debt_resolution_hero_page.js')
const DebtResolutionValuePropsTop = require('./debt_resolution_value_props_top_page.js')
const DebtResolutionValuePropsBottom = require('./debt_resolution_value_props_bottom_page.js')
const DebtResolutionStatement = require('./debt_resolution_statement_page.js')
const DebtResolutionPopup = require('./debt_resolution_popup_page.js')

class DebtResolution extends BasePage {
    get pagePath() { return '/l/debt-relief' }
    get pageInfo() {
        return {
            title: 'Debt Resolution' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.hero = new DebtResolutionHero()
        this.valueProps1 = new DebtResolutionValuePropsTop(0)
        this.debtResolutionStatement = new DebtResolutionStatement()
        this.valueProps2 = new DebtResolutionValuePropsBottom(1)
        this.popup = new DebtResolutionPopup()
    }

    async validateStaticContent() {
        const sections = [
            this.hero,
            this.valueProps1,
            this.debtResolutionStatement,
            this.valueProps2,
            this.popup,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.hero,
            this.popup,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }
}

module.exports = DebtResolution