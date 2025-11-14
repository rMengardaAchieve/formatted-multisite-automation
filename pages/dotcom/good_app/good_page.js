/**
 * @author mhuang
 * @date 03-24-23
*/

const BasePage = require('../dotcom_base_page.js')
const GoodBenefitsGrid = require('./good_benefits_grid.js')
const GoodCloser = require('./good_closer.js')
const GoodFaq = require('./good_faq.js')
const GoodFeature = require('./good_feature.js')
const GoodHero = require('./good_hero.js')

class GoodPage extends BasePage {
    get pagePath() { return '/good-app' }
    get pageInfo() {
        return {
            title: 'GOOD App - Get out of Debt' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.goodHero = new GoodHero()
        this.goodFeature = new GoodFeature()
        this.goodBenefitsGrid = new GoodBenefitsGrid()
        this.goodFaq = new GoodFaq()
        this.goodCloser = new GoodCloser()
    }

    async validateStaticContent() {
        const sections = [
            this.goodHero,
            this.goodFeature,
            this.goodBenefitsGrid,
            this.goodFaq,
            this.goodCloser
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.goodHero,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }
}

module.exports = GoodPage