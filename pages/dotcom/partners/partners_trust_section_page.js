/**
* @author mhuang
* @date 02-27-2023
*/

const BasePage = require('../dotcom_base_page.js')
const contentful = require('../../../utils/contentful.js')

class PartnersTrustMarkers extends BasePage {
    // contentful db
    async titleContent() { return contentful.getEntryText('5FrTPtvxBZj1AmdhOFISl3') }
    async cardContent() { return await contentful.getEntryText('502C5aj6lfXWdKqVgq1O5N') }

    // element selectors
    get title() { return $('[data-testid="trust-markers-section"] h3') }
    get cardContainers() { return $$('[data-testid="trust-markers-item"]') }
    getCardTextsByIndex(index) { return $$(`[data-testid="trust-markers-item"]:nth-of-type(${index}) > p`) }

    async validateContent() {
        const content = await this.cardContent()

        await this.title.scrollIntoView({ block: 'center' })
        await this.title.validateText(await this.titleContent())

        for (const [index, map] of content.entries()) {
            await this.cardContainers[index].scrollIntoView()
            await this.getCardTextsByIndex(index + 1)[0].validateText(map.cardTitle)
            await this.getCardTextsByIndex(index + 1)[1].validateText(map.cardText)
        }
    }
}

module.exports = PartnersTrustMarkers