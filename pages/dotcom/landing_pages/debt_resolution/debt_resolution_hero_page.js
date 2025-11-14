/**
 * @author rmengarda
 * @date 05-16-2025
*/

const contentful = require('../../../../utils/contentful.js')
const HeroV2 = require('../../shared_components/shared_herov2_page.js')

class DebtResolutionHero extends HeroV2 {
    async getHeroEyebrowContent() { return await contentful.getEntryText('3U5huhha6JsfEAk6zo3y0X') }
    async getHeroTitleContent() { return await contentful.getEntryText('2mjYjqIlOffjSg2zOSGQhn') }
    async getHeroSubtitleContent() { return await contentful.getEntryText('bpbxuCIRCgDQullbatQyT') }
    async getHeroButtonContent() { return await contentful.getEntryText('4iNfEbhKdDn5tcFcvf5HpB') }
    async getHeroSliderConfig() { return await contentful.getEntryText('7DXe6IuNPP5PaN1BpYgiP1') }

    async validateCTA() {
        await super.validateCTA()
        await super.validateSliderUsingKeyboard()
        await super.validateSliderUsingClick()
        await super.validateHrefAndSubmit(true)
    }
}

module.exports = DebtResolutionHero