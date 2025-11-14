/**
 * @author rmengarda
 * @date 05-16-2025
*/

const BasePage = require('../../dotcom_base_page.js')
const HomeLoansHero = require('./home_loans_hero_page.js')
const HomeLoansValuePropsTop = require('./home_loans_value_props_top_page.js')
const HomeLoansStatement = require('./home_loans_statement_page.js')
const HomeLoansValuePropsBottom = require('./home_loans_value_props_bottom_page.js')
const HomeLoansPopup = require('./home_loans_popup_page.js')

class HomeLoans extends BasePage {
    get pagePath() { return '/l/home-loans' }
    get pageInfo() {
        return {
            title: 'Home Loans' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.hero = new HomeLoansHero()
        this.valuePropsTop = new HomeLoansValuePropsTop()
        this.statement = new HomeLoansStatement()
        this.valuePropsBottom = new HomeLoansValuePropsBottom()
        this.popup = new HomeLoansPopup()
    }

    async validateStaticContent() {
        const sections = [
            this.hero,
            this.valuePropsTop,
            this.statement,
            this.valuePropsBottom,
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
            this.valuePropsBottom,
            this.popup,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }
}

module.exports = HomeLoans