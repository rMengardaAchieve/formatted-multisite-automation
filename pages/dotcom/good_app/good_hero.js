/**
* @author mhuang
* @date 02-07-2023
*/

const contentful = require('../../../utils/contentful.js')
const SharedAppHero = require('../shared_components/shared_app_hero.js')

class GoodHero extends SharedAppHero {    
    // contentful db
    async eyebrowContent() { return await contentful.getEntryText('3tvAB50Xh6IlQu6mHoGOsi') }
    async titleContent() { return await contentful.getEntryText('6VdNg3HYz0JNcrvhk4CzwY') }
    async copyContent() { return await contentful.getEntryText('7bzEyAIZNsWEi0F0kWOt6K') }
    async appleButtonContent() { return await contentful.getEntryText('4NYGcRAOOOvLgOQGkxKgi0') }
    async googleButtonContent() { return await contentful.getEntryText('7vesT93YIcp9Adfo6cSPkW') }

    get appleLink() { return ('https://apps.apple.com/us/app/achieve-good-get-out-of-debt/id1613574429')}
    get googleLink() { return ('https://play.google.com/store/apps/details?id=com.achieve.good') }
}

module.exports = GoodHero