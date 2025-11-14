/**
 * @author drodriguezFDR
 * @date 11-04-2022
*/
const BasePage = require('../../../achieve_base_page.js')

class AuthSharedElements extends BasePage {

    constructor() {
        super()
    }

    //Footer Content
    get footerAchieveLeader() { return $('div[class*="FooterAchieve_footer-section"] > p:nth-of-type(2)') }
    get footerAchieveDisclosure() { return $('[data-testid="footer-page-disclosure"] > p') }
    get footerAchieveCopy() { return $('div[class*="FooterAchieve_footer-copyright"] span') }

    get auth0FooterAchieveLeader() { return $('p.footer-text') }
    get auth0FooterAchieveDisclosure() { return $('p.footer-caption') }
    get auth0FooterAchieveCopy() { return $('p.footer-copyright') }

    //Privacy Element
    getPrivacyStatement() { return '//div[contains(@class,"PrivacyStatement_privacy-statement") or contains(@class,"privacy-message")]' }
    get privacyStatement() { return $(`${this.getPrivacyStatement()}`) }
    get privacyStatementLink() { return $(`${this.getPrivacyStatement()}//a`) }

    //Back to Achieve Element
    get backToAchieve() { return $('//span[contains(text(),"Back to Achieve") or contains(@data-testid,"back-to-achieve")]/..') }

    //Content
    get privacyLinkContent() {
        return {
            text: 'We\'re committed to protecting your privacy. Learn more',
            href: `${this.baseUrl}policies#Privacy-Policy`,
            target: '_blank',
        }
    }
    get backToSignInContent() { return { text: 'Back to Achieve', href: this.baseUrlWithoutSlash } }

    get footerAchieveLeaderContent() { return 'Achieve is the leader in digital personal finance, built to help everyday people move forward on the path to a better financial future.' }
    get footerDisclosureContent() {
        return 'Achieve.com (NMLS ID #138464) operates as a marketing lead generator for affiliates and non-affiliates, and as a ' +
            'broker for loans and debt resolution services offered by its affiliates. We also offer certain mobile applications that allow consumers to view and analyze ' +
            'their finances. We may take applications for our affiliates, but we do not make credit decisions, originate loans, process consumer loan or bill payments, ' +
            'or provide any other financial services. We do not collect any fees or other compensation from consumers.'
    }
    get footerCopyContent() { return `© ${new Date().getFullYear()} Achieve.com, LLC. All rights reserved.` }
    get auth0footerCopyContent() { return `© ${new Date().getFullYear()} Achieve. All rights reserved.` }

    //Methods
    async validatePrivacyContent() {
        await this.privacyStatement.waitForExist()
        await this.privacyStatement.validateText(this.privacyLinkContent.text)
        await this.privacyStatementLink.validateHref(this.privacyLinkContent.href)
        await this.privacyStatementLink.validateAttribute('target', this.privacyLinkContent.target)
    }

    async validatePrivacyLinkIsNotDisplayed() {
        await this.privacyStatement.waitForExist({ reverse: true })
        await this.privacyStatement.waitForDisplayed({ reverse: true })
    }

    async validatePrivacyLink() {
        await this.privacyStatement.waitForExist()
        await this.privacyStatement.waitForDisplayed()
        await this.privacyStatementLink.validateHref(this.privacyLinkContent.href)
        await this.privacyStatementLink.click()
        await browser.switchToWindow((await browser.getWindowHandles())[1])
        await browser.addStep('Verifying privacy windows was opened', await browser.getUrl() == this.privacyLinkContent.href)
    }

    async validateBackToAchieveContent(isVisible = false) {
        if (isVisible) {
            await this.backToAchieve.waitForExist()
            await this.backToAchieve.waitForDisplayed()
            await this.backToAchieve.validateText(this.backToSignInContent.text)
            await this.backToAchieve.validateHref(this.backToSignInContent.href)
        } else {
            await this.backToAchieve.waitForExist({ reverse: true })
            await this.backToAchieve.waitForDisplayed({ reverse: true })
        }
    }

    async verifyBackToAchieveLink() {
        let expectedUrl = await (await this.backToAchieve).getAttribute('href')
        await this.validateBackToAchieveContent()
        await this.backToAchieve.click()
        await browser.waitUntil(async () => {
            return (await browser.getUrl()).includes(expectedUrl)
        })
    }

    async validateFooter(isAuthWeb = true) {
        isAuthWeb ? await this.validateAuthWebFooterContent() : await this.validateAuth0FooterContent()
    }

    async validateAuthWebFooterContent() {
        await this.footerAchieveLeader.waitForExist()
        await this.footerAchieveLeader.waitForDisplayed()
        await this.footerAchieveLeader.validateText(this.footerAchieveLeaderContent)
        await this.footerAchieveDisclosure.waitForExist({ reverse: true })
        //await this.footerAchieveDisclosure.validateText(this.footerDisclosureContent) //Disclosure temporarily removed.
        await this.footerAchieveCopy.validateText(this.footerCopyContent)
    }

    async validateAuth0FooterContent() {
        await this.auth0FooterAchieveLeader.waitForExist()
        await this.auth0FooterAchieveLeader.waitForDisplayed()
        await this.auth0FooterAchieveLeader.validateText(this.footerAchieveLeaderContent)
        await this.auth0FooterAchieveDisclosure.waitForDisplayed({ reverse: true })
        //await this.auth0FooterAchieveDisclosure.validateText(this.footerDisclosureContent)
        await this.auth0FooterAchieveCopy.validateText(this.auth0footerCopyContent)
    }

}

module.exports = AuthSharedElements