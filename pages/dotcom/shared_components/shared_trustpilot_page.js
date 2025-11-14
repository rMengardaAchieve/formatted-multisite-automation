/**
* @author mhuang
* @date 11-27-2023
*/

const BasePage = require('../dotcom_base_page.js')

class SharedTrustpilot extends BasePage {
    get componentName() { return 'SharedTrustpilot' }

    // selectors
    get trustpilotSection() { return $('[data-testid="trustpilot-carousel-section"]') }
    get trustpilotSectionLazyLoadContainer() { return $('[data-testid="lazy-loaded-TrustpilotCarouselSection"]') }
    get trustpilotEyebrow() { return $('[data-testid="trustpilot-carousel-section"] [data-testid="title-divider-eyebrow"]') }
    get trustpilotTitle() { return $('[data-testid="trustpilot-carousel-section"] [data-testid="title-divider-title"]') }
    get trustpilotWidget() { return $('[class="trustpilot-widget"] iframe') }
    get trustpilotWidgetReviews() { return $$('[class="tp-widget-review"]') }

    async validateContent() {
        if (await this.trustpilotSectionLazyLoadContainer.isExisting()) {
            await (await this.trustpilotSectionLazyLoadContainer).scrollIntoView({ block: 'center' })
        }
        await (await this.trustpilotWidget).waitForDisplayed({ timeout: 20000 })
        await (await this.trustpilotWidget).scrollIntoView({ block: 'center' })
        await this.trustpilotTitle.validateText(await this.getTitleContent())
        if (this.getEyebrowContent) {
            const eyebrowContent = await this.getEyebrowContent()
            await this.trustpilotEyebrow.validateText((eyebrowContent).toUpperCase())
        }
        await browser.addStep('Validating trust pilot widget is displayed in viewport', await (await this.trustpilotWidget).isDisplayedInViewport())

        await browser.switchToFrame(await this.trustpilotWidget)
        await browser.addStep('Validating trust pilot widget reviews are displayed', (await this.trustpilotWidgetReviews).length != 0)
        await browser.switchToParentFrame()
    }
}

module.exports = SharedTrustpilot