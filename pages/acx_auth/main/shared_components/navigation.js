/**
 * @author drodriguezFDR
 * @date 09-23-2022
*/
const ContactFormPage = require('../../../dotcom/contact_us/contact_us_page.js')
const urlData = require('../../../../data/url_data.js')

class SignInNav {

    //Header locators
    get logo() { return $('[data-testid="header-logo"]') }

    //Footer locators
    get footerLogo() { return $('[data-testid="logo"]') }
    get contactUs() { return $('//p[contains(@class,"FooterAchieve_footer-contact")]') }
    get contactUsLink() { return $('[data-testid="contact-us"]') }

    get footerTextElement() { return $('//div[contains(@class,"footer-section")]/p[2]') }
    get disclosureTextElement() { return $('//div[contains(@class,"footer-disclosure")]/p') }

    get contactUsText() { return 'For help visit our Contact Us page' }
    get contactUsLinkContent() { return { text: 'Contact Us', href: urlData.brand.achieve['prd'] + '/about/contact-us' } }
    get footerText() {
        return 'Achieve is the leader in digital personal finance, built to help everyday people move forward on the path ' +
            'to a better financial future.'
    }
    get disclosureText() {
        return 'Achieve.com (NMLS ID #138464) operates as a marketing lead generator for affiliates and non-affiliates, ' +
            'and as a broker for loans and debt resolution services offered by its affiliates. We also offer certain mobile applications ' +
            'that allow consumers to view and analyze their finances. We may take applications for our affiliates, but we do not make credit ' +
            'decisions, originate loans, process consumer loan or bill payments, or provide any other financial services. We do not collect ' +
            'any fees or other compensation from consumers.'
    }

    //Methods
    async validateFooter() {
        await this.footerLogo.waitForExist()
        await this.footerLogo.waitForDisplayed()
        await this.footerTextElement.validateText(this.footerText)
        await this.disclosureTextElement.waitForExist({ reverse: true })
        return await this.validateContactUsSection()
    }

    async validateContactUsSection() {
        await this.contactUs.validateText(this.contactUsText)
        await this.contactUs.validateText(this.contactUsLinkContent.text)
        await this.contactUsLink.validateHref(this.contactUsLinkContent.href)
    }

    async goToContactUs(autoSwitchTab = true) {
        await this.contactUsLink.waitForClickable()
        await this.contactUsLink.jsClick()
        if (autoSwitchTab) await browser.switchToWindow((await browser.getWindowHandles())[1]) //Contact form was opened on a new tab
        return new ContactFormPage()
    }

}

module.exports = SignInNav