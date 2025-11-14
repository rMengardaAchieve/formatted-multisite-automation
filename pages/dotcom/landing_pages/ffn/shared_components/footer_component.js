/**
 * @author drodriguezFDR
 * @date 06-02-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const urlData = require('../../../../../data/url_data.js')
const actionsUtils = require('../../../../../utils/actions_utils.js')

class FFNLandingArticleFooterComponentPage {

    //Header locators
    get sliderSection() { return $('[data-testid=multi-slider-section]') }
    get footerLinksLocator() { return $$('[data-testid=simple-footer-menu] a') }
    get footerDisclosure() { return $('[data-testid=simple-footer-disclosure]') }

    get footerLinksContent() {
        return [
            {
                text: 'Privacy Policy',
                url: '/privacy.pdf'
            },
            {
                text: 'Terms of Use',
                url: '/terms-of-use'
            },
            {
                text: 'Contact Us',
                url: '/terms-of-use'
            },
            {
                text: 'About Us',
                url: '/who-we-help'
            },
            {
                text: 'Disclaimers',
                url: '/terms-of-use',
                anchor: '#Disclaimers'
            },
            {
                text: 'FAQs',
                url: '/how-we-help'
            }
        ]
    }

    //Methods
    async isDisplayed() {
        await this.footerDisclosure.waitForDisplayed()
    }

    async verifyFooterLinks() {
        await this.isDisplayed()
        // Looping through each links
        for (const [index, elem] of await this.footerLinksLocator.entries()) {
            if (this.footerLinksContent[index].text != this.footerLinksContent[0].text) {
                logger.log(`Verifying Link: ${this.footerLinksContent[index].text}`)
                await elem.validateText(this.footerLinksContent[index].text)
                let anchor = this.footerLinksContent[index]?.anchor ? this.footerLinksContent[index].anchor : ''
                await elem.validateHref(urlData.brand.ffn.prd + this.footerLinksContent[index].url + anchor)

                // Verifying click and redirection
                await actionsUtils.tryToClickOrRefreshBeforeNewAttempt(elem, this.footerLinksContent[index].url)
                const handles = await browser.getWindowHandles()
                if (handles.length > 1) {
                    await browser.closeWindow()
                    await browser.switchToWindow((await browser.getWindowHandles())[0])
                } else {
                    await browser.back()
                }
            } else {
                logger.log(`verifyFooterLinks | Skipping PDF verification Link: ${this.footerLinksContent[index].text} due headless limitation. ` +
                    'Verifying href attribute')
                await elem.validateHref(this.footerLinksContent[index].url)
            }

        }
    }

    // This method requires validateParameter function. We must use verifyFooterUtms from ffn_landing_base_page.js
    async verifyFooterLinksVerifyingUtms(expectedUtms, validateParameterFn) {
        await this.isDisplayed()
        // Looping through each links
        for (const [index, elem] of await this.footerLinksLocator.entries()) {
            if (this.footerLinksContent[index].text != this.footerLinksContent[0].text) {
                logger.log(`verifyFooterLinksVerifyingUtms | Verifying Link: ${this.footerLinksContent[index].text}. Clicking on link`)

                // Verifying click and redirection
                await actionsUtils.tryToClickOrRefreshBeforeNewAttempt(elem, this.footerLinksContent[index].url)
                // https://www.freedomfinancialnetwork.com/terms-of-use?utm_medium=qa_campaign_medium&utm_media=qa_campaign_media&utm_source=qa_campaign_source%23Disclaimers#Disclaimers
                await validateParameterFn(expectedUtms)
                const handles = await browser.getWindowHandles()
                if (handles.length > 1) {
                    await browser.closeWindow()
                    await browser.switchToWindow((await browser.getWindowHandles())[0])
                } else {
                    await browser.back()
                }
            } else {
                logger.log(`verifyFooterLinksVerifyingUtms | Skipping PDF verification Link: ${this.footerLinksContent[index].text} due headless limitation. ` +
                    'Verifying href attribute')
                await elem.validateHref(this.footerLinksContent[index].url)
            }

        }
    }
}

module.exports = FFNLandingArticleFooterComponentPage