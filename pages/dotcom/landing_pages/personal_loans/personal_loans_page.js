/**
 * @author rmengarda
 * @date 05-16-2025
*/

const BasePage = require('../../dotcom_base_page.js')
const PersonalLoansHero = require('./personal_loans_hero_page.js')
const PersonalLoansValuePropsTop = require('./personal_loans_value_props_top_page.js')
const PersonalLoansStatement = require('./personal_loans_statement_page.js')
const PersonalLoansValuePropsBottom = require('./personal_loans_value_props_bottom_page.js')
const PersonalLoansPopup = require('./personal_loans_popup_page.js')

class PersonalLoans extends BasePage {
    get pagePath() { return '/l/personal-loans' }
    get pageInfo() {
        return {
            title: 'Personal Loans' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.hero = new PersonalLoansHero()
        this.valuePropsTop = new PersonalLoansValuePropsTop()
        this.statement = new PersonalLoansStatement()
        this.valuePropsBottom = new PersonalLoansValuePropsBottom()
        this.popup = new PersonalLoansPopup()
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

module.exports = PersonalLoans