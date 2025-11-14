/**
* @author mhuang
* @date 02-07-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedAppHero = require('../shared_components/shared_app_hero.js')

class MoloHero extends SharedAppHero {
    // contentful db
    async eyebrowContent() { return await contentful.getEntryText('2MvioeUQJhWp0BikhAM1sw') }
    async titleContent() { return await contentful.getEntryText('3R35DKu7qUkFrOSjXO9Yqy') }
    async copyContent() { return await contentful.getEntryText('5850eqjlcyeBYs9ANJQJxU') }
    async appleButtonContent() { return await contentful.getEntryText('1rKTeOO2fqXZeXhWJ1I1An') }
    async googleButtonContent() { return await contentful.getEntryText('6UojSTIG8M6zQx3sEBYnDh') }

    // element selectors
    get eyebrow() { return $('//h1') }
    get title() { return $('[data-testid="molo-hero-title"]') }
    get copy() { return $('[data-testid="molo-hero-copy"]') }

    get appleLink() { return ('https://apps.apple.com/us/app/achieve-molo-money-left-over/id1645182043') }
    get googleLink() { return ('https://play.google.com/store/apps/details?id=com.achieve.molo.production') }

    async isDisplayed() {
        await this.title.waitForDisplayed()
        await this.copy.waitForDisplayed()
    }

    async validateContent() {
        await this.eyebrow.validateText(await this.eyebrowContent())
        await this.title.validateText(await this.titleContent())
        await this.copy.validateText(await this.copyContent())
    }
}

module.exports = MoloHero