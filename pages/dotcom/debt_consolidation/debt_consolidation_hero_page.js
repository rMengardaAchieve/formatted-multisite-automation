/**
 * @author mhuang
 * @date 06-09-23
*/

const contentful = require('../../../utils/contentful')
const DotcomBasePage = require('../dotcom_base_page')

class DebtConsolidationHero extends DotcomBasePage {
    async getEyebrowContent() { return await contentful.getEntryText('1E9aCRyDUVWGCuDqEFCGvQ') }
    async getTitle() { return await contentful.getEntryText('4mTACVGNfUneyfS2AUcgVs') }
    async getHeroButtonContent() { return await contentful.getEntryText('5tThvLf6CHCmf1bHUuT27e') }

    get eyebrow() { return $('[data-testid="HomeHeroV2_section"] h1') }
    get title() { return $('[data-testid="HomeHeroV2_title"]') }
    get buttonText() { return $('[data-testid="HomeHeroV2_section"] a p') }
    get button() { return $('[data-testid="HomeHeroV2_section"] a') }

    async validateContent() {
        await this.eyebrow.validateText(await this.getEyebrowContent())
        await this.title.validateText(await this.getTitle())
        await this.button.validateText((await this.getHeroButtonContent()).text)
    }

    async validateCTA() {
        let url = (await this.getHeroButtonContent()).href
        await this.validateCtaButtonAndGoBack(this.button, url)
    }
}

module.exports = DebtConsolidationHero