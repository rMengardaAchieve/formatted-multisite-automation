/**
 * @author mhuang
 * @date 12-12-2023
 */

//Pages imports
const BasePage = require('../../../dotcom_base_page.js')
const HomeEquityMpHeroSlider = require('./home_equity_mp_hero_section.js')
const HomeEquityMpUserProblem = require('./home_equity_mp_user_problem_section.js')
const HomeEquityMpValueProps1 = require('./home_equity_mp_value_props1_section.js')
const HomeEquityMpValueProps2 = require('./home_equity_mp_value_props2_section.js')

class HomeEquityMPPage extends BasePage {
    constructor() {
        super()
        this.heroSliderSection = new HomeEquityMpHeroSlider()
        this.userProblemSection = new HomeEquityMpUserProblem()
        this.valueProps1Section = new HomeEquityMpValueProps1()
        this.valueProps2Section = new HomeEquityMpValueProps2()
    }

    get pagePath() {
        return '/home-equity-loan-mp'
    }
    get pageInfo() {
        return {
            title:
                'Achieve Loans | Home Equity Loan & HELOC' + this.titleSuffix,
        }
    }

    async validateStaticContent() {
        const sections = [
            this.userProblemSection,
            this.valueProps1Section,
            this.valueProps2Section,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validatePageCTA() {
        const sections = [this.heroSliderSection, this.valueProps2Section]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }
}

module.exports = HomeEquityMPPage
