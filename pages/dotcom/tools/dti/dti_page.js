/**
 * @author mhuang
 * @date 08/09/23
*/

const DotcomBasePage = require('../../dotcom_base_page.js')
const DTIArticlesCarousel = require('./dti_articles_carousel_page.js')
const DTIProductCards = require('./dti_product_cards_page.js')
const DTITool = require('./dti_tool_page.js')

class DTIPage extends DotcomBasePage {

    get pagePath() { return '/tools/debt-income-ratio-calculator' }
    get pageInfo() {
        return {
            title: 'Debt to Income Ratio Calculator' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.DTITool = new DTITool()
        this.DTIProductCards = new DTIProductCards()
        this.DTIArticlesCarousel = new DTIArticlesCarousel()
    }

    async isPageDisplayed() {
        await this.DTIProductCards.isSectionDisplayed()
    }

    async validateStaticContent() {
        const sections = [
            this.DTITool,
            this.DTIProductCards,
            this.DTIArticlesCarousel
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.DTITool,
            this.DTIProductCards,
            this.DTIArticlesCarousel
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }

    async validateDTIScenarios() {
        await this.DTITool.validateScenarios()
    }

    async validateDTIToolTips() {
        await this.DTITool.validateToolTips()
    }
}

module.exports = DTIPage