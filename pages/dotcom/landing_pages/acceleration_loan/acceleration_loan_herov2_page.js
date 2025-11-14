/**
* @author rmengarda
* @date 06-05-2025
*/

const contentful = require('../../../../utils/contentful.js')
const HeroV2 = require('../../shared_components/shared_herov2_page.js')

class AccelerationLoanHeroV2 extends HeroV2 {
    async getHeroEyebrowContent() { return await contentful.getEntryText('19Iy0y36gPV7roDRhxMrax') }
    async getHeroTitleContent() { return await contentful.getEntryText('1t6OYyHUfQ1J82XlBnLjJu') }
    async getHeroSubtitleContent() { return await contentful.getEntryText('1r5nfuG5dklDSwseBujQzo') }

    //overwritten methods
    async validateContent() {
        await (await this.heroSection).scrollIntoView()
        if (await (await this.heroEyebrow).isExisting()) {
            await this.heroEyebrow.validateText(await this.getHeroEyebrowContent())
        }
        await this.heroTitle.validateText(await this.getHeroTitleContent())
        await this.heroSubtitle.validateText(await this.getHeroSubtitleContent())
    }
}

module.exports = AccelerationLoanHeroV2