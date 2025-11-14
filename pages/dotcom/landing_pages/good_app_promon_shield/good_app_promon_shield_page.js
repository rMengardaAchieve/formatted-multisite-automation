/**
 * @author rmengarda
 * @date 05-16-2025
*/

const BasePage = require('../../dotcom_base_page.js')
const GoodAppPromonShieldContentPage = require('./good_app_promon_shield_content_page.js')

class GoddAppPromonShieldPage extends BasePage {
    get pagePath() { return '/l/good-app-errorpage?code=03' }
    get pageInfo() {
        return {
            title: 'Good App Errors Page' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.content = new GoodAppPromonShieldContentPage()
    }

    async isDisplayed() {
        await browser.waitForPageToLoad()
        await browser.waitForUrl(this.baseUrl)
        await this.content.isDisplayed()
    }

    async validateStaticContent() {
        const sections = [
            this.content,
        ]

        for (const section of sections) {
            await section.validateContent()
        }
    }
}

module.exports = GoddAppPromonShieldPage