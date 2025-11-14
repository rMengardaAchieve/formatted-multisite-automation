/**
 * @author mhuang
 * @date 12-15-2024
*/

const BasePage = require('../dotcom_base_page.js')

class AchieveTCBBanner extends BasePage {
    get pagePath() { return '/personal-loans' }
    get pagePathRedirect() { return '/resolve-debt' }
    constructor() {
        super()
    }

    get tcbBannerContainer() { return $('[data-testid="tcb-banner"]') }
    get tcbBannerText() { return $('[data-testid=tcb-banner] [class*=body] > div:nth-child(2)') }
    get tcbBannerX() { return $('[data-testid="tcb-x-icon"]') }
    get tcbBannerButton() { return $('[data-testid="tcb-ok-button"]') }
    get tcbBannerPrivacyPolicyLink() { return $('[data-testid="tcb-banner"] a') }
    get policiesPageBody() { return $('[data-testid="policies-body-section"]') }
    get firstHeaderNavItem() { return $('li[data-item-index="0"]') }
    get firstFooterNavItem() { return $('[data-testid="footer-menu-0"]') }
    get heroButton() { return $('[data-testid="product-hero-slider-container"] a') }

    get tcbBannerOkBtnText() { return 'Ok' }
    get tcbBannerTextString() {
        return `We use and allow cookies and similar tools on our websites to enable essential functionalities and to better understand how visitors use our site (including use of session replay technology), as well as for personalization, social media features, and advertising. Read our 
privacy policy
 to learn more. By closing this box or by your continued use of our sites, you accept such use.` }
    get tcbBannerPrivacyPolicyHref() { return '/policies#Privacy-Policy' }
    get tcbBannerCookieName() { return 'achieve_tracking_consent_banner' }

    async validateBanner() {
        await this.navigateWithoutExperiments(false)
        await browser.addStep(`Validating banner position is at the top, current y pos is ${await this.getBannerPosition()}`, await this.getBannerPosition() > 700)
        await this.validateBannerContents()
        await this.validateBannerBehaviorAfterAccepting()
    }

    async validateBannerContents() {
        // Validate banner showing up
        await browser.addStep('Validating that a banner does show up', await this.tcbBannerContainer.waitForDisplayed({ timeout: 5000 }))

        // Validate banner text and buttons
        await this.tcbBannerText.validateText(this.tcbBannerTextString)
        await this.tcbBannerButton.validateText(this.tcbBannerOkBtnText)
        await browser.addStep('Validating that the x icon shows and is clickable', await this.tcbBannerX.isDisplayed() && await this.tcbBannerX.isClickable())
        await browser.addStep('Validating that the ok button shows and is clickable', await this.tcbBannerButton.isDisplayed() && await this.tcbBannerButton.isClickable())
        await browser.addStep(`Validate that the privacy policy link href is ${this.tcbBannerPrivacyPolicyHref}`, await this.tcbBannerPrivacyPolicyLink.getAttribute('href') === this.tcbBannerPrivacyPolicyHref)

        // Validate privacy policies link & page
        await this.tcbBannerPrivacyPolicyLink.click()
        const windowHandles = await browser.getWindowHandles()
        await browser.switchToWindow(windowHandles[windowHandles.length - 1])
        await browser.addStep('Validate that the page is now on privacy policies and policies body is displayed', await this.policiesPageBody.waitForDisplayed({ timeout: 10000 }))
        await browser.switchToWindow(windowHandles[0])
    }

    async validateBannerBehaviorAfterAccepting() {
        // Click banner and validate banner disappears, sets cookie, and validate cookie properties
        await this.tcbBannerButton.click()
        await browser.addStep('Validating that the banner is gone after accepting', !(await this.tcbBannerContainer.isDisplayed()))
        const tcbBannerCookie = await browser.getCookies(this.tcbBannerCookieName)
        await browser.addStep('Validate that the tcb banner cookie is set', tcbBannerCookie.length === 1)
        const tcbBannerCookieValue = JSON.parse(decodeURIComponent(tcbBannerCookie[0].value))
        await browser.addStep('Validate that the tcb banner cookie name', tcbBannerCookie[0].name === this.tcbBannerCookieName)
        await browser.addStep('Validate that the tcb banner cookie value has the required keys of visitId, contentfulId, and contentfulVersion',
            ['visitId', 'contentfulId', 'contentfulVersion'].every(key =>
                Object.hasOwn(tcbBannerCookieValue, key)
            ))

        // Refresh page and check that banner does not display
        await browser.refresh()
        await browser.waitForPageToLoad()
        await browser.addStep('Validate that the tcb banner is not showing up after refresh', !(await this.tcbBannerContainer.isDisplayed()))

        // Navigate to a different page and check that banner does not display
        await browser.url(this.achieveBaseUrl + this.pagePathRedirect)
        await browser.waitForPageToLoad()
        await browser.addStep('Validate that the tcb banner is not showing up after navigating to another page', !(await this.tcbBannerContainer.isDisplayed()))
    }

    async validateFullBlockingBannerBehavior() {
        // Validate full blocking banner behavior by checking header, body, and footer items are not clickable
        await browser.addStep('Validating that the header items are not clickable', !(await this.firstHeaderNavItem.isClickable()))

        await browser.addStep('Validating that the hero button is not clickable', !(await this.heroButton.isClickable()))

        await this.firstFooterNavItem.scrollIntoView()
        await browser.addStep('Validating that the footer items are not clickable', !(await this.firstFooterNavItem.isClickable()))
    }

    async getBannerPosition() {
        // Return banner y position
        const bannerLocation = await this.tcbBannerContainer.getLocation()
        return bannerLocation.y
    }
}

module.exports = AchieveTCBBanner