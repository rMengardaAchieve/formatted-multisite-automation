/**
 * @author drodriguezFDR
 * @date 07-13-2022
*/

//Pages imports
const BasePage = require('../../dotcom_base_page.js')
const CloserStatement = require('./section_closer_statement_page')
const FaqPage = require('./section_faq_page.js')
const HeroSlider = require('./section_hero_slider_page.js')
const ProductCards = require('./section_product_cards_page')
const UserProblem = require('./section_user_problem_page.js')
const ValueProps1 = require('./section_value_props1_page.js')
const ValueProps2 = require('./section_value_props2_page.js')
const { cleanExperimentalUrl } = require('../../../../utils/utils.js')

class PersonalLoansPage extends BasePage {

    constructor() {
        super()
        this.closerStatementSection = new CloserStatement()
        this.heroSliderSection = new HeroSlider()
        this.faqSection = new FaqPage()
        this.productCardsSection = new ProductCards()
        this.userProblemSection = new UserProblem()
        this.valueProps1Section = new ValueProps1()
        this.valueProps2Section = new ValueProps2()
    }

    get pagePath() { return '/personal-loans' }
    get pageInfo() {
        return {
            title: 'PERSONAL LOANS (Apply FREE for a Personal Loan Online)' + this.titleSuffix
        }
    }

    //Method
    async isDisplayed() {
        await this.faqSection.isDisplayed()
    }

    async validateStaticContent() {
        const sections = [
            this.userProblemSection,
            this.faqSection,
            this.productCardsSection,
            this.valueProps1Section,
            this.valueProps2Section,
            this.closerStatementSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCssStyle() {
        const sections = [
            this.faqSection,
            this.closerStatementSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateSectionStyle()
        }
    }

    async validatePageCTA() {
        const sections = [
            this.headerComponent,
            this.heroSliderSection,
            this.faqSection,
            this.productCardsSection,
            this.valueProps2Section,
            this.closerStatementSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }

    async validatePageStructure(isSanityTest = false, verifyRoute = false) {
        if (!isSanityTest) {
            await this.verifyMetaCanonical(cleanExperimentalUrl(await browser.getUrl()))
            await this.verifyMetaTitle(this.pageInfo.title)
            await this.verifyUniqueH1Tag(false)
        }

        await this.headerComponent.verifyHeaderLinks(verifyRoute)
        await this.footerComponent.validateFooterContent()
    }
}

module.exports = PersonalLoansPage