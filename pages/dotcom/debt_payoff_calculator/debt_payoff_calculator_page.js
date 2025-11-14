/**
 * @author mhuang
 * @date 01-10-2024
*/

const BasePage = require('../dotcom_base_page.js')
const DebtPayoffTool = require('./debt_payoff_tool_page.js')

class DebtPayoffCalculatorPage extends BasePage {
    get pagePath() { return '/tools/debt-payoff-calculator' }
    get pageInfo() {
        return {
            title: 'Debt Payoff Calculator' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.debtPayoffTool = new DebtPayoffTool()
    }

    async isPageDisplayed() {
        await this.debtPayoffTool.isSectionDisplayed()
    }

    async validateStaticContent() {
        const sections = [
            this.debtPayoffTool
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.debtPayoffTool
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }

    async validateScenarios() {
        await this.debtPayoffTool.validateScenarios()
    }
}

module.exports = DebtPayoffCalculatorPage