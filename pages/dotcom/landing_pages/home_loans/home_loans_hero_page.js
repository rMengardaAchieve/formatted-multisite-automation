/**
 * @author rmengarda
 * @date 05-16-2025
*/

const contentful = require('../../../../utils/contentful.js')
const HeroV2 = require('../../shared_components/shared_herov2_page.js')

class HomeLoansHero extends HeroV2 {
    async getHeroEyebrowContent() { return await contentful.getEntryText('IazhAJi64lARDquvKwyWB') }
    async getHeroTitleContent() { return await contentful.getEntryText('408HgGIe0R5ZM0dfLtchEs') }
    async getHeroSubtitleContent() { return await contentful.getEntryText('ZwtHLWADzFdPDbU9TciSg') }
    async getHeroButtonContent() { return await contentful.getEntryText('4xZAN2hTlQQKyfz7MbvDTz') }
    async getHeroSliderConfig() { return await contentful.getEntryText('VQ7hNQFFlC8YM0Pc5rQEN') }

    async validateCTA() {
        await super.validateCTA()
        await super.validateSliderUsingKeyboard()
        await super.validateSliderUsingClick()
        await super.validateHrefAndSubmit(true)
    }
}

module.exports = HomeLoansHero