/**
 * @author drodriguezFDR
 * @date 01-19-2024
*/

const BasePage = require('@ffn/automation-core/pages/base_page.js')
const utils = require('../../../utils/utils.js')

class ArDexBasePage extends BasePage {

    get pageUrl() { return `https://achieve.${utils.getEnvFixed()}.ffngcp.com/resolve-debt/enroll/` }
    get pageTitleElement() { return $('[data-testid="step-title"], [data-testid="client-offer-intro-text"], [data-testid="thank-you-title"], [class*=ErrorContainer_main], #out_of_date_call_now') }

    get titleContent() { return 'You’ve been accepted into the Achieve Resolution program!' }

    async isDisplayed() {
        await this.pageTitleElement.waitForDisplayed({ timeout: 90000 })
        this.logger.log(await this.pageTitleElement.getText())
    }

}

module.exports = ArDexBasePage