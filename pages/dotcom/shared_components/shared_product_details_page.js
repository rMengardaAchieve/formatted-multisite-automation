/**
* @author mhuang
* @date 06-09-23
*/

const DotcomBasePage = require('../dotcom_base_page.js')

class SharedProductDetails extends DotcomBasePage {
    get componentName() { return 'SharedProductDetails' }

    get defaultAlternatingCtaFlag() { return false }
    // selectors
    getDesktopProductDetailsContainer() { return ('div[class*= block] > [data-testid=pd-section]') }
    get productDetailsContainer() { return $('[data-testid="ProductDetailsTabs_section"]') }
    get productDetailsEyebrow() { return $('[data-testid="pd-eyebrow"]') }
    get productDetailsTitle() { return $('[data-testid="pd-title"]') }
    get productDetailsSections() { return $$('[data-testid="pd-section"]') }
    get productDetailsSectionEyebrow() { return $$('[data-testid="pd-item-eyebrow"]') }
    get productDetailsSectionTitle() { return $$('[data-testid="pd-item-title"]') }
    get productDetailsSectionSubtitle() { return $$('[data-testid="pd-item-subtitle"]') }
    get iconListItems() { return $$('p[data-testid="default-icon-list-item"]') }
    get productDetailSectionPrimaryCta() { return $$(`${this.getDesktopProductDetailsContainer()} [data-testid="pd-item-primary-cta"]`) }
    get productDetailSectionPrimaryCtaText() { return $$(`${this.getDesktopProductDetailsContainer()} [data-testid="pd-item-primary-cta"] > a`) }
    get productDetailSectionSecondaryCta() { return $$('[data-testid="pd-item-secondary-cta"]') }
    get productDetailSectionSecondaryCtaText() { return $$('[data-testid="pd-item-secondary-cta"] > p') }
    getProductDetailsSectionByIndex(index) { return $$('[data-testid="pd-section"]')[index] }
    getProductDetailsSectionEyebrowByIndex(index) { return $$('[data-testid="pd-section"]')[index].$('[data-testid="pd-item-eyebrow"]') }
    getProductDetailsSectionTitleByIndex(index) { return $$('[data-testid="pd-section"]')[index].$('[data-testid="pd-item-title"]') }
    getProductDetailsSectionSubtitleByIndex(index) { return $$('[data-testid="pd-section"]')[index].$('[data-testid="pd-item-subtitle"]') }
    async getProductDetailsSectionIconListItemsByIndex(index) { return (await (await $$('[data-testid="pd-section"]')[index]).$$('[data-testid="default-icon-list-item"]')) }

    get stickyTabsContainer() { return $$('[data-testid="sticky-tabs-container"]') }
    get stickyTabsOuterContainer() { return $$('[data-testid="sticky-tabs-outer-container"]') }
    getStickyTabsOuterContainerByIndex(index) { return ($$('[data-testid="sticky-tabs-outer-container"]'))[index] }
    getStickyTabsButtonsByContainerIndex(index) { return ($$('[data-testid="sticky-tabs-outer-container"]'))[index].$$('button') }
    getStickyTabsSectionsByContainerIndex(index) { return ($$('[data-testid="sticky-tabs-outer-container"]'))[index].$$('div[data-tab-label]') }

    get stickyTabsButtonContainer() { return $$('[aria-label="sticky scrollable tabs component"]') }
    get defaultStickyTabsIndex() { return 0 }
    // methods
    async validateContent() {
        let content = await this.getGridContent()
        await (await this.productDetailsContainer).scrollIntoView({ block: 'end' })

        if (await (await this.productDetailsEyebrow).isExisting() && await (await this.productDetailsEyebrow).getText() != '') {
            await this.productDetailsEyebrow.validateText(await this.getEyebrowContent())
        }

        await this.productDetailsTitle.validateText(await this.getTitleContent())

        for (let i = 0; i < content.length; i++) {
            await (await this.getProductDetailsSectionByIndex(i)).scrollIntoView()
            /*
            * For this section there's an animation which might result in
            * the getText() function to return ''. This wait is to force
            * wait until there's some data
            */
            await browser.waitUntil(async () => {
                const text = await content[i].cardTitle
                return text.trim().length > 0
            }, {
                timeout: 5000,
                timeoutMsg: 'Element took too long to load'
            })
            await (await this.getProductDetailsSectionTitleByIndex(i).validateText(content[i].cardTitle))

            for (const [index, listItem] of (await this.getProductDetailsSectionIconListItemsByIndex(i)).entries()) {
                await listItem.validateText(content[i].iconCardItem[index])
            }

            // Check this for default alternating flag.
            // If it's true and the index is even, or if it's false, then proceed with the validations
            if (!this.defaultAlternatingCtaFlag || (this.defaultAlternatingCtaFlag && i % 2 === 0)) {
                if (await (await this.productDetailSectionPrimaryCtaText)[i]?.isExisting()) {
                    await (await this.productDetailSectionPrimaryCtaText)[i].validateText(content[i].buttonContent.text)
                }
                if (await (await this.productDetailSectionSecondaryCtaText)[i]?.isExisting()) {
                    await (await this.productDetailSectionSecondaryCtaText)[i].validateText(content[i].secondaryButtonContent.text)
                }
            }

        }
    }

    async validateCTA() {
        let content = await this.getGridContent()
        await (await this.productDetailsContainer).scrollIntoView({ block: 'end' })
        await browser.pause(500)
        for (let i = 0; i < content.length; i++) {
            await (await this.getProductDetailsSectionByIndex(i)).scrollIntoView({ block: 'center' })
            // Check this for default alternating flag.
            // If it's true and the index is even, or if it's false, then proceed with the validations
            if (!this.defaultAlternatingCtaFlag || (this.defaultAlternatingCtaFlag && i % 2 === 0) || content[i]?.buttonContent) {
                let step = i > 0 ? (i - 1) : i
                let primaryCta = (await this.productDetailSectionPrimaryCta)[step]
                let secondaryCta = (await this.productDetailSectionSecondaryCta)[step]

                if (primaryCta) {
                    await primaryCta.scrollIntoView({ behavior: 'smooth' })
                    await primaryCta.waitForDisplayed()
                    await this.validateCtaButtonAndGoBack(primaryCta, content[i].buttonContent.href)
                    await this.productDetailsContainer.waitForExist()
                    await this.scrollThroughPageToGetElementsLoaded()
                }

                await (await this.getProductDetailsSectionByIndex(i)).scrollIntoView({ block: 'center', behavior: 'smooth' })
                if (secondaryCta) {
                    await secondaryCta.scrollIntoView({ behavior: 'smooth' })
                    await secondaryCta.waitForDisplayed()
                    await this.validateCtaButtonAndGoBack(secondaryCta, content[i].secondaryButtonContent.href)
                    await this.productDetailsContainer.waitForExist()
                    await this.scrollThroughPageToGetElementsLoaded()
                }
            }
        }
    }

    async validateStickyTabsScrollBehavior() {
        if (((await browser.getWindowSize()).width < this.cssBreakpoints.width1024)) {
            let stickyTabsContainer = await this.getStickyTabsOuterContainerByIndex(this.defaultStickyTabsIndex)
            await browser.addStep('Validate sticky tabs exist in mobile size', await (await this.stickyTabsContainer[this.defaultStickyTabsIndex]).isExisting())
            await (await this.getStickyTabsOuterContainerByIndex(this.defaultStickyTabsIndex)).scrollIntoView({ block: 'start' })
            let stickyTabsSections = await this.getStickyTabsSectionsByContainerIndex(this.defaultStickyTabsIndex)
            let stickyTabsButtons = await this.getStickyTabsButtonsByContainerIndex(this.defaultStickyTabsIndex)
            for (const [index, entries] of stickyTabsButtons.entries()) {
                await stickyTabsSections[index].scrollIntoView({ block: 'center', behavior: 'smooth' })
                await browser.pause(1000)
                await browser.addStep(`Validating correct sticky tab ${await entries.getText()} is selected after scrolling to its section`, await entries.getAttribute('aria-selected') === 'true')
                await browser.addStep('Validating Sticky Tabs is still in viewport after scrolling to next section', await stickyTabsContainer.isDisplayedInViewport())
            }
            // eslint-disable-next-line no-undef
            await browser.execute(() => window.scrollTo(0, document.body.scrollHeight))
            await browser.pause(500)
            await browser.addStep('Validating Sticky Tabs is no longer in viewport after scrolling to bottom of page', !(await stickyTabsContainer.isDisplayedInViewport()))
        } else {
            await browser.pause(2000) //we need a pretty large pause here because the element needs to be loaded and then hidden
            await this.scrollThroughPageToGetElementsLoaded()
            await browser.addStep('Verify that sticky tabs do not show up on desktop sizes', (await this.stickyTabsContainer).length == 1)
        }
    }
}

module.exports = SharedProductDetails