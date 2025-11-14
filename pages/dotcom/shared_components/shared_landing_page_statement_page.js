/**
* @author rmengarda
* @date 05-19-2025
*/

const BasePage = require('../dotcom_base_page.js')

class LandingPageStatement extends BasePage {
    get componentName() { return 'SharedLandingPageStatement' }

    get statementTitle() { return $('[data-testid="problem-statement-title-text"]') }
    get statementSubtitle() { return $('[data-testid="problem-statement-subtitle-text"]') }

    /**
     * Will check hero section is visible as expected
     */
    async isStatementDisplayed() {
        await this.statementTitle.waitForDisplayed()
    }

    async validateContent() {
        await this.isStatementDisplayed()
        await this.statementTitle.validateText(await this.getHeroTitleContent())
        await this.statementSubtitle.validateText(await this.getHeroSubtitleContent())
    }
}

module.exports = LandingPageStatement