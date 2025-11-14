/**
* @author mhuang
* @date 10-06-23
*/

const css_data = require('../../../data/dotcom/css_data.js')
const BasePage = require('../dotcom_base_page.js')

class SharedTrustMarkers extends BasePage {
    get componentName() { return 'SharedTrustMarkers' }

    // selectors
    get trustMarkersSection() { return $('[data-testid="trust-markers-section"]') }
    get trustMarkersContainer() { return $('[data-testid="trust-markers-markers-container"]') }
    getTrustMarkerItemByIndex(index) { return $(`[data-testid="trust-markers-markers-container"] > div:nth-of-type(${index})`) }
    get trustMarkerTitle() { return ' [data-testid="trust-markers-item-title"]' }
    get trustMarkerSubtitle() { return ' p[data-testid="trust-markers-item-subtitle"]' }

    get sectionBgCss() { return { 'background-color': css_data.colors.white } }

    async validateContent() {
        const content = await this.getTrustMarkersContent()
        await (await this.trustMarkersSection).scrollIntoView({ block: 'center' })

        for (const [index, map] of content.entries()) {
            const trustMarkerItem = await this.getTrustMarkerItemByIndex(index + 1)

            const cardTitle = await trustMarkerItem.$(this.trustMarkerTitle)
            const cardSubtitle = await trustMarkerItem.$(this.trustMarkerSubtitle)

            if (!cardTitle.error && map.cardTitle) {
                await cardTitle.validateText(map.cardTitle)
            }
            if (!cardSubtitle.error && map.cardText) {
                await cardSubtitle.validateText(map.cardText)
            }
        }
    }

    async validateSectionStyle() {
        await this.trustMarkersSection.waitForDisplayed()
        await browser.addStep('Validating section background', await this.getBackgroundStyle(await this.trustMarkersSection) == JSON.stringify(this.sectionBgCss))

    }
}

module.exports = SharedTrustMarkers