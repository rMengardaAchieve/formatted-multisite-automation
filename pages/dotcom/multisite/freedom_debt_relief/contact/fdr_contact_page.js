/**
 * @author drodriguez
 * @date 10-30-2025
*/

const FreedomDebtReliefBasePage = require('../freedom_debt_relief_base_page')
const ContactHeroSection = require('./fdr_hero_section')
const ContactFirstValuePropsSection = require('./fdr_contact_us_first_value_props_section')
const ContactSecondValuePropsSection = require('./fdr_contact_us_second_value_props_section')
const ContactAddressSection = require('./fdr_address_section')
const ContactEmailFormSection = require('./fdr_email_form_section')
const ContactLearnMoreSection = require('./fdr_learn_more_section')

class FDRContactPage extends FreedomDebtReliefBasePage {
    get pagePath() { return '/contact' }
    get pageInfo() {
        return {
            title: 'Contact US' + super.titleSuffix,
            description: 'Freedom Debt Relief is here to help. Please contact us by phone at 1-800-910-0065 or via email for more ' +
                'information about our debt settlement services.',
            canonical: `${this.baseUrl}${this.pagePath}/`
        }
    }

    constructor() {
        super()
        this.contactHeroSection = new ContactHeroSection()
        this.contactFirstValuePropsSection = new ContactFirstValuePropsSection()
        this.contactSecondValuePropsSection = new ContactSecondValuePropsSection()
        this.contactAddressSection = new ContactAddressSection()
        this.contactEmailFormSection = new ContactEmailFormSection()
        this.contactLearnMoreSection = new ContactLearnMoreSection()

    }

    async pageIsDisplayed() {
        await this.contactHeroSection.componentIsDisplayed()
        await this.contactEmailFormSection.componentIsDisplayed()
    }

    async validateStaticContent() {
        const sections = [
            this.contactHeroSection,
            this.contactFirstValuePropsSection,
            this.contactSecondValuePropsSection,
            this.contactAddressSection,
            this.contactEmailFormSection,
            this.contactLearnMoreSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await this.pageIsDisplayed()
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.contactHeroSection,
            this.contactAddressSection,
            this.contactEmailFormSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await this.pageIsDisplayed()
            await section.validateCTA()
        }
    }

}

module.exports = FDRContactPage