/**
 * @author mhuang
 * @date 01-13-2023
*/

const AchieveBasePage = require('../../achieve_base_page.js')

class SitemapXMLPage extends AchieveBasePage {
    get pagePath() { return '/sitemap.xml' }
    get sitemapindex() { return $$("div > div > div > div[class='folder'] > div[class='opened'] > div > span:nth-child(2)")}
    get sitemap() { return $('div[id="webkit-xml-viewer-source-xml"]') }

    constructor() {
        super()
        this.map = new Map() 
    } 
    
    async validateContent() {
        await this.buildMap()

        let dateArr = Array.from(this.map.values())
        dateArr.sort().reverse()
        let mapValueIter = this.map.values()

        for (const date of dateArr) {
            await browser.addStep('Validating dates are in descending order', date == mapValueIter.next().value) 
        }
        
        for (let key of this.map.keys()) {
            this.logger.log('Navigating to next sitemap url: ', key)
            await browser.url(key)
            await browser.waitForPageToLoad()

            await browser.addStep('Validating sitemap url is valid: ', await this.sitemap.isExisting())
        }

    }
    
    async buildMap(map) {
        await this.sitemap.waitForExist()
        let arr = await this.sitemapindex
        if (!map) map = this.map
            
        for (let i = 0; i < arr.length - 1; i = i + 2) {
            map.set(await arr[i].getText(), await arr[i + 1].getText())
        }
    }
}

module.exports = SitemapXMLPage