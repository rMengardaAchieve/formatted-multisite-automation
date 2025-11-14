/**
 * @author drodriguezFDR
 * @date 06-14-2022
 */

const AlchemerPage = require('./shared_components/shared_alchemer_page.js')
const BasePage = require('../achieve_base_page.js')
const blackList = require('../../data/dotcom/blacklist_glossary.js')
const { cleanExperimentalUrl } = require('../../utils/utils.js')
const { experimentalFlags } = require('../../data/dotcom/achieve_data.js')
const { FIVE_SEC, TEN_SEC } = require('../../data/constants/time.js')
const HeaderNavigationComponent = require('./shared_components/shared_header_component.js')
const FooterNavigationComponent = require('./shared_components/shared_footer_navigation.js')
class DotcomBasePage extends BasePage {

    constructor() {
        super()
        this.alchemerPage = new AlchemerPage()
        this.headerComponent = new HeaderNavigationComponent()
        this.footerComponent = new FooterNavigationComponent()
    }
    get titleSuffix() { return ' | Achieve' }

    get getAllH1() { return $$('//h1') }
    get tcbConsentBanner() { return $('iframe[id="tcb-container"]') }
    async checkAndRemoveConsentBanner() {
        if (await this.tcbConsentBanner.isExisting()) {
            await browser.execute(() => {
                const banner = document.getElementById('tcb-container')
                if (banner) {
                    banner.remove()
                }
            })
            this.logger.log('tcbConsentBanner has been removed.')
        }
    }

    getFormattedAmount(amount) {
        return '$' + new Intl.NumberFormat('en-US').format(amount)
    }

    convertToNumber(currencyFormat) {
        return Number(currencyFormat.replace(/[^0-9.-]+/g, ''))
    }

    async validatePageStructure(isSanityTest = false, verifyRoute = false) {
        if (!isSanityTest) {
            await this.verifyMetaCanonical(cleanExperimentalUrl(await browser.getUrl()))
            await this.verifyMetaTitle(this.pageInfo.title)
            await this.verifyUniqueH1Tag()
        }

        await this.headerComponent.verifyHeaderLinks(verifyRoute)
        await this.footerComponent.validateFooterContent()
    }

    async validatePageStructureNoNav() {
        await this.verifyMetaCanonical(cleanExperimentalUrl(await browser.getUrl()))
        await this.verifyMetaTitle(this.pageInfo.title)
    }

    async validateCtaButtonAndGoBack(ctaElement, expectedUrl, backFlag = false) {
        const currentUrl = await browser.getUrl()
        await ctaElement.scrollIntoView({ block: 'center' })
        await this.clickAndCloseNewTabIfExisting(ctaElement)

        this.logger.log('Navigating to ', expectedUrl)
        await browser.waitForPageToLoad()
        await browser.waitUntil(async () => {
            return await browser.getUrl() !== (await browser.getUrl()).includes(expectedUrl.split('?')[1])
        })
        this.logger.log('Navigating back to ', currentUrl)

        try {
            this.logger.log('Attempting to navigate back using backFlag: ' + backFlag)
            await this.doNavigateBack(backFlag, currentUrl)
        } catch (e) {
            this.logger.log('Error navigating back to previous page: ' + e)
            this.logger.log('Doing a new attempt to navigate back to ' + currentUrl)
            await this.doNavigateBack(backFlag, currentUrl)
        }
    }

    async doNavigateBack(backFlag = false, currentUrl) {
        backFlag ? await browser.back() : await browser.url(currentUrl)
        await browser.waitForUrl(currentUrl)
        await browser.waitForPageToLoad()
    }

    async validateBlackListWords() {
        await browser.waitUntil(async () => {
            const elements = await this.footerComponent.footerTextContent
            return elements.length > 0 && (await elements[0].isDisplayed())
        }, {
            timeout: FIVE_SEC,
            timeoutMsg: 'Footer content did not load in time'
        })

        for (const elem of await this.footerComponent.footerTextContent) {
            for (const word of blackList.footerBlacklistWords) {
                await browser.addStep(`Verifying ${word} is not present on footer content`, !(await elem.getText()).includes(word))
            }
        }
    }

    async validateVideoCtaAndVideoFrame(videoElement, exitElement, expectedVideoUrl) {
        await (await videoElement).waitForDisplayed()
        await browser.addStep(`Testing if video element has url attribute containing: ${expectedVideoUrl}`, await (await videoElement.getAttribute('src')).includes(expectedVideoUrl))
        await (await exitElement).waitForClickable()
        await (await exitElement).click()
    }

    async closeAlchemerModalIfVisible() {
        await this.alchemerPage.closeIfVisible()
    }

    async scrollThroughPageToGetElementsLoaded(skipScrollToHeader = false) {
        await this.headerComponent.isDisplayed()
        await this.footerComponent.isDisplayed()
        await this.footerComponent.scrollToFooter()
        if (!skipScrollToHeader) {
            await this.headerComponent.scrollToHeader()
        }
    }

    getExperimentQueryParameter(experimentVariant) {
        switch (experimentVariant) {
            case experimentalFlags.control:
                return '?utm_source=control'
            case experimentalFlags.variationA:
                return '?utm_source=variation_a'
            case experimentalFlags.variationB:
                return '?utm_source=variation_b'
            case experimentalFlags.variationC:
                return '?utm_source=variation_c'
            case experimentalFlags.unassigned:
                return '?utm_source=unassigned'
            case experimentalFlags.devqa:
                return '?utm_source=dev-qa'
            case experimentalFlags.none:
                return ''
            default:
                return '?utm_source=off'
        }
    }

    async navigate(experimentVariant = '', setBannerCookie = true) {
        await super.setDefaultBrowserSize()
        const pagePath = this.achieveBaseUrl + this.pagePath + this.getExperimentQueryParameter(experimentVariant)
        this.logger.log('Navigating to ' + pagePath)
        await browser.url(pagePath)
        await browser.waitForPageToLoad()

        // Set cookie to remove the display of the tcb banner
        if (setBannerCookie) await this.setCookieBypass()

    }

    /**
     * This Method will navigate adding query parameters after page navigation
     * @param {String} parameters string query paramters to be added after pagePath
     * @param {Boolean} setBannerCookie true as default. Will skip the cookies consent banner
     */
    async navigateAddingQueryParameter(parameters, setBannerCookie = true) {
        await super.setDefaultBrowserSize()
        this.logger.log(`Navigating to: ${this.baseUrl}${this.pagePath}${parameters}`)

        await browser.url(this.baseUrl + this.pagePath + parameters)
        await browser.waitForPageToLoad()

        // Set cookie to remove the display of the tcb banner
        if (setBannerCookie) await this.setCookieBypass()
    }

    async clickWithFallback(element) {
        try {
            // Attempt to click using WebDriverIO's native click
            await element.scrollIntoView({ behavior: 'smooth', block: 'center' })
            await element.waitForClickable({ timeout: TEN_SEC })
            await element.click()
            this.logger.log('Successfully clicked element using WebDriverIO click.')
        } catch (error) {
            if (error.message.includes('element click intercepted')) {
                // If interception occurs, fallback to JavaScript click
                this.logger.log('Element click intercepted. Falling back to JavaScript click.')

                await element.jsClick()

                this.logger.log('Successfully clicked element using JavaScript click.')
            } else {
                // Rethrow if it's a different error
                throw error
            }
        }
    }

    /**
     * Clicks on an element and closes the newly opened tab.
     * The function attempts to click the element using WebDriverIO's native click,
     * and if an interception occurs, it falls back to a JavaScript click.
     * After the click, it waits for a new tab to open, switches to it, closes it,
     * and then returns to the original tab.
     * 
     * @param {WebdriverIO.Element} element - The element to be clicked.
     */
    async clickAndCloseNewTabIfExisting(element) {
        const originalHandle = await browser.getWindowHandle()
        const handlesBefore = await browser.getWindowHandles()

        // Attempt to click the element with fallback
        await this.clickWithFallback(element)

        // Wait until a new tab might open
        const handlesAfter = await browser.getWindowHandles()

        // If a new tab was opened
        if (handlesAfter.length > handlesBefore.length) {
            // Find the newly opened tab
            const newHandle = handlesAfter.find(h => !handlesBefore.includes(h))

            if (newHandle) {
                // Switch to the new tab
                await browser.switchToWindow(newHandle)
                await browser.waitForPageToLoad()

                // Close the new tab
                await browser.closeWindow()

                // Switch back to the original tab
                await browser.switchToWindow(originalHandle)
            }
        }
    }

    /**
     * This method will set the consent banner cookie to skip the banner feature
     */
    async setCookieBypass() {
        await browser.setCookies([
            {
                name: 'achieve_tracking_consent_banner',
                value: 'qa_test',
            }
        ])
    }
}

module.exports = DotcomBasePage
