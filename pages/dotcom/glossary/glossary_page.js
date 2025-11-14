/**
 * @author drodriguez
 * @date 10/24/2025
*/

const BasePage = require('../dotcom_base_page.js')
const GlossaryDefinitions = require('./glossary_definitions_page.js')

class GlossaryPage extends BasePage {
    get pagePath() { return '/glossary' }
    get pageInfo() {
        return {
            title: 'Financial Glossary' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.glossaryDefinitions = new GlossaryDefinitions()
    }

    async pageIsDisplayed() {
        await this.glossaryDefinitions.componentIsDisplayed()
    }
    async validateStaticContent() {
        const sections = [
            this.glossaryDefinitions
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.glossaryDefinitions,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }

    async verifyLetterScrollBar(letter = 'G') {
        await this.glossaryDefinitions.verifyLetterScrollBar(letter)
    }
}

module.exports = GlossaryPage