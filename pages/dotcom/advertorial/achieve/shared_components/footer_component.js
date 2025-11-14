/**
 * @author drodriguezFDR
 * @date 06-02-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const HomePageV2 = require('../../../home_v2/home_v2_page.js')

class AchieveAdvertorialFooterComponentPage {

    //Header locators
    get footerLinksColumns() { return $$('nav [data-testid=footer-menus]') }
    get footerLinksLocator() { return 'li > a' }
    get footerLogo() { return $('[data-testid=footer-menus] [data-testid=achieve-logo]') }
    get importantInfoTitle() { return $('[data-testid=footer-menu-title]') }

    get footerLinksContent() {
        return [
            {
                title: 'Important Info',
                links: [
                    { text: 'Policies', href: '/policies' },
                    { text: 'Privacy', href: '/policies#Privacy-Policy' },
                    { text: 'CA Privacy', href: '/policies#CA-Privacy' },
                    { text: 'Licenses', href: '/licenses' }
                ]
            }
        ]
    }

    //Methods
    async isDisplayed() {
        await this.footerLogo.waitForDisplayed()
        await this.importantInfoTitle.waitForDisplayed()
    }

    async clickOnFooterLogoAndGoToTheHomepage() {
        await this.isDisplayed()
        await this.footerLogo.click()
        return new HomePageV2()
    }

    async verifyFooterLinks() {
        await this.isDisplayed()
        // Looping through each column
        for (const [index, elem] of await this.footerLinksColumns.entries()) {
            logger.log(`Verifying ${this.footerLinksContent[index].title} footer links`)

            // Looping through each column link
            for (const [linkIndex, linkElem] of await elem.$$(this.footerLinksLocator).entries()) {
                logger.log(`Verifying Link: ${this.footerLinksContent[index].links[linkIndex].text}`)
                await linkElem.validateText(this.footerLinksContent[index].links[linkIndex].text)
                await linkElem.validateHref(this.footerLinksContent[index].links[linkIndex].href)

                // Verifying click and redirection
                await linkElem.click()
                await browser.waitForUrl(this.footerLinksContent[index].links[linkIndex].href)
                await browser.back()
                await this.isDisplayed()
            }
        }

        // Verifying footer logo link
        const dotcomHomePage = await this.clickOnFooterLogoAndGoToTheHomepage()
        await dotcomHomePage.isDisplayed()
        await browser.back()
        await this.isDisplayed()
    }
}

module.exports = AchieveAdvertorialFooterComponentPage