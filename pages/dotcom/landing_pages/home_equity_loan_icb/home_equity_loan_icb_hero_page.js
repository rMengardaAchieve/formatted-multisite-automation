/**
 * @author rmengarda
 * @date 05-16-2025
*/

const contentful = require('../../../../utils/contentful.js')
const HeroV2 = require('../../shared_components/shared_herov2_page.js')

class HomeEquityLoanICBHero extends HeroV2 {
    async getHeroEyebrowContent() { return await contentful.getEntryText('4JCIup2qNwYrSkoYGyqp4D') }
    async getHeroTitleContent() { return await contentful.getEntryText('DCY9oDftQgN4hhrkwFj5u') }
    async getHeroSubtitleContent() { return await contentful.getEntryText('2VfabpA4lmiliLwgBfPinw') }
    async getHeroButtonContent() { return await contentful.getEntryText('Ym0CkX6bl9LR4Ce5Q8NGo') }
    async getHeroSliderConfig() { return await contentful.getEntryText('1qmUrPzYynp0UJ0QnDptsd') }

    async validateCTA() {
        await super.validateCTA()
        await super.validateSliderUsingKeyboard()
        await super.validateSliderUsingClick()
        await super.validateHrefAndSubmit(true)
    }
}

module.exports = HomeEquityLoanICBHero