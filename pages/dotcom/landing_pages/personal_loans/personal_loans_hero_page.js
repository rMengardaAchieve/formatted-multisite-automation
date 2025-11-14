/**
 * @author rmengarda
 * @date 05-16-2025
*/

const contentful = require('../../../../utils/contentful.js')
const HeroV2 = require('../../shared_components/shared_herov2_page.js')

class PersonalLoansHero extends HeroV2 {
    async getHeroEyebrowContent() { return await contentful.getEntryText('2MZVg6Z7Etr1ECB8ZliIQY') }
    async getHeroTitleContent() { return await contentful.getEntryText('2MzWU2asUWRdv2vUnYCOqO') }
    async getHeroSubtitleContent() { return await contentful.getEntryText('3frAqjeIpgO5IJzBVl9Gqv') }
    async getHeroButtonContent() { return await contentful.getEntryText('1jORMlk4ffixhn6qIexK9E') }
    async getHeroSliderConfig() { return await contentful.getEntryText('2BXEnNQidV2rUrZR5LTA7t') }

    async validateCTA() {
        await super.validateCTA()
        await super.validateSliderUsingKeyboard()
        await super.validateSliderUsingClick()
        await super.validateHrefAndSubmit(true)
    }
}

module.exports = PersonalLoansHero