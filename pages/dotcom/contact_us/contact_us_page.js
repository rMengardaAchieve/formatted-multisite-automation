/**
 * @author mhuang
 * @date 11-28-2022
*/

const BasePage = require('../dotcom_base_page.js')
const ContactUsConnect = require('./contact_us_connect_page.js')
const ContactUsForm = require('./contact_us_form_page.js')
const ContactUsHero = require('./contact_us_hero_page.js')
const ContactUsCloser = require('./contact_us_closer_page.js')

class ContactUsPage extends BasePage {

    get pagePath() { return '/about/contact-us' }
    get pageInfo() {
        return {
            title: 'Contact Us | Achieve'
        }
    }

    constructor() {
        super()
        this.contactUsHeroSection = new ContactUsHero()
        this.contactUsFormSection = new ContactUsForm()
        this.contactUsConnectSection = new ContactUsConnect()
        this.contactUsCloserSection = new ContactUsCloser()
    }

    async isDisplayed() {
        await this.contactUsHeroSection.isDisplayed()
    }

    async validateContactUsPageStaticContent() {
        const sections = [
            this.contactUsHeroSection,
            this.contactUsFormSection,
            this.contactUsConnectSection,
            this.contactUsCloserSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateContactUsPageCta() {
        const sections = [
            this.contactUsHeroSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCta()
        }
    }

    async validateCssStyle() {
        const sections = [
            this.contactUsHeroSection,
            this.contactUsFormSection,
            this.contactUsConnectSection,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateSectionStyle()
        }
    }

}

module.exports = ContactUsPage