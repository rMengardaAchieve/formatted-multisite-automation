/**
* @author mhuang
* @date 03-27-23
*/

const contentful = require('../../../utils/contentful.js')
const SharedAppFeatures = require('../shared_components/shared_app_features.js')

class GoodFeature extends SharedAppFeatures {
    // contentful db
    async getGridContent() { return await contentful.getEntryText('1wwVJkk3zN8bcAwsdIiuWs') }

    async validateContent() {
        const content = await this.getGridContent()
        await this.scrollThroughPageToGetElementsLoaded()
        for (let i = 0; i < content.length; i++) {
            let text = ''

            const elem = await this.getGoodPageFeatureTitleByIndex(i)

            elem.waitForDisplayed({ timeout: 10000 })

            await browser.waitUntil(async () => {
                await elem.scrollIntoView()
                text = await elem.getHTML()
                return text.trim().length > 0
            }, {
                timeout: 10000,
                timeoutMsg: 'Element took too long to load'
            })
            const cleanedText = text.replace(/<sup[^>]*>.*?<\/sup>/g, '').replace(/<[^>]*>/g, '').trim()
            await expect(cleanedText).toBe(content[i].title)
            await (await this.getGoodPageFeatureContentByIndex(i)).scrollIntoView({ behavior: 'smooth' })
            await (await this.getGoodPageFeatureHeaderByIndex(i)).validateText(content[i].header)
            await (await this.getGoodPageFeatureContentByIndex(i)).validateText(content[i].content)
        }
    }
}

module.exports = GoodFeature