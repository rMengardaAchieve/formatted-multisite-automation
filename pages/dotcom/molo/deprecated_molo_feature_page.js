/**
* @author mhuang
* @date 02-07-2023
*/

const BasePage = require('../dotcom_base_page.js')
const contentful = require('../../../utils/contentful.js')

class MoloFeature extends BasePage {    
    // contentful db
    async eyebrowContent() { return (
        [            
            await contentful.getEntryText('NLrDwevV39T3WiQvnQYX6'),
            await contentful.getEntryText('3x97UCiRUCtzljSXMpIIwO'),
            await contentful.getEntryText('2meaqE85bGXX3zOHYxMKF8'),
        ]
    )}
    async appleButtonContent() { return await contentful.getEntryText('1rKTeOO2fqXZeXhWJ1I1An') }
    async googleButtonContent() { return await contentful.getEntryText('6UojSTIG8M6zQx3sEBYnDh') }

    // element selectors
    get featureBox () { return $$('[class*="MoloSection_molo-card-box"]') }
    get featureEyebrow() { return $$('p[class*="MoloSection_molo-card-text-title"]') }
    get featureTitle() { return $$('[class*="MoloSection_molo-card-text-header"]') }
    get featureCopy() { return $$('[class*="MoloSection_molo-card-text-content"]') }
    get appStoreButtons() { return $$('[class*="MoloSection_molo-card-text"] a[data-testid="molo-hero-app-store-btn"]')}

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

module.exports = MoloFeature