/**
 * @author rmengarda
 * @date 05-16-2025
*/

const contentful = require('../../../../utils/contentful.js')
const HeroV2 = require('../../shared_components/shared_herov2_page.js')

class HomeEquityLoanPerkspotHero extends HeroV2 {
    async getHeroEyebrowContent() { return await contentful.getEntryText('71h2iY4Q97SMmT91UdYdeV') }
    async getHeroTitleContent() { return await contentful.getEntryText('5tP7rPQQbH0esVAVWIexHW') }
    async getHeroSubtitleContent() { return await contentful.getEntryText('4RVx2hu320LXZTYjAhA1tH') }
    async getHeroButtonContent() { return await contentful.getEntryText('907p9vbxgOR98zo2i3T7E') }
    async getHeroSliderConfig() { return await contentful.getEntryText('AdadhYaAvo9YGnGtZMFA5') }

    async validateCTA() {
        await super.validateCTA()
        await super.validateSliderUsingKeyboard()
        await super.validateSliderUsingClick()
        await super.validateHrefAndSubmit(true)
    }
}

module.exports = HomeEquityLoanPerkspotHero