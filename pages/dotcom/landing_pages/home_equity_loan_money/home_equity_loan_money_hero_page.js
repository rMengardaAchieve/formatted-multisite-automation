/**
 * @author rmengarda
 * @date 05-16-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedLandingPageHero = require('../../shared_components/shared_landing_page_hero_page.js')

class HomeEquityLoanMoneyHero extends SharedLandingPageHero {

    async getHeroBreadcrumbContent() { return await contentful.getEntryText('4UmRRgPU3kfgDO5t4DQf8g') }
    async getHeroTitleContent() { return await contentful.getEntryText('3cutwWXJmyALyhGVzBRL74') }
    async getHeroSubtitleContent() { return await contentful.getEntryText('2xiHR5CIKr0rRjLg5nFo7V') }

    async getHeroSliderTextContent() { return await contentful.getEntryText('1BsVuo8wibsZZnpyuBE684') }
    async getHeroSliderConfig() { return await contentful.getEntryText('1uAR6pqBfCGxyrINDKmzn1') }
    async getHeroSliderStatsTitleContent() { return await contentful.getEntryText('2EXrdC8K94gF9UWXDJLSG5') }

    async validateCTA() {
        await super.validateCTA()
        await super.validateSliderUsingKeyboard()
        await super.validateSliderUsingClick()
    }
}

module.exports = HomeEquityLoanMoneyHero