/**
* @author mhuang
* @date 03-24-23
*/

const BasePage = require('../dotcom_base_page.js')

class SharedAppFeatures extends BasePage {
    get componentName() { return 'SharedAppFeatures' }

    // element selectors
    get featureBox() { return $$('[data-testid="molo-card-container"]') }
    get featureEyebrow() { return $$('[data-testid="molo-card-text-title"]:not(sup)') }
    get featureTitle() { return $$('[data-testid="molo-card-text-header"]') }
    get featureCopy() { return $$('[data-testid="molo-card-text-content"]') }
    get appStoreButtons() { return $$('[data-testid="app-store-btn-container"] a') }
    async getGoodPageFeatureTitleByIndex(index) {
        const container = await $$('[data-testid="molo-card-container"]')[index]
        return await container.$('h3')
    }
    async getGoodPageFeatureHeaderByIndex(index) {
        const container = await $$('[data-testid="molo-card-container"]')[index]
        return await container.$('h2')
    }
    async getGoodPageFeatureContentByIndex(index) {
        const container = await $$('[data-testid="molo-card-container"]')[index]
        return await container.$('[data-testid="molo-card-text-content"]')
    }

    // css styling

    async validateContent() {
        let content = await this.eyebrowContent()

        for (const [index, map] of content.entries()) {
            await this.featureBox[index].scrollIntoView()
            await this.featureEyebrow[index].validateText(map.title)
            await this.featureTitle[index].validateText(map.header)
            await this.featureCopy[index].validateText(map.content)
        }
    }
}

module.exports = SharedAppFeatures