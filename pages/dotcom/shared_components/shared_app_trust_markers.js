/**
* @author mhuang
* @date 03-27-23
*/

const BasePage = require('../dotcom_base_page.js')

class SharedAppTrustMarkers extends BasePage {
    get componentName() { return 'SharedAppTrustMarkers' }

    // element selectors
    get eyebrow() { return $('[data-testid="trust-markers-content"] > :nth-child(1)') }
    get subtitle() { return $('[data-testid="trust-markers-content"] > p:nth-child(2)') }
    get cardContainers() { return $$('[data-testid="trust-markers-item"]') }
    getCardTextsByIndex(index) { return $$(`[data-testid="trust-markers-item"]:nth-of-type(${index}) > p`) }

    async validateContent() {
        const content = await this.cardContent()

        await this.eyebrow.scrollIntoView()
        await this.eyebrow.validateText((await this.eyebrowContent())[0].toUpperCase())
        await this.subtitle.validateText(await this.subtitleContent())

        for (const [index, map] of content.entries()) {
            await this.cardContainers[index].scrollIntoView()
            await this.getCardTextsByIndex(index + 1)[0].validateText(map.cardTitle)
            await this.getCardTextsByIndex(index + 1)[1].validateText(map.cardText)
        }
    }
}

module.exports = SharedAppTrustMarkers