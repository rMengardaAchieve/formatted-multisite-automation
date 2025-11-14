/**
 * @author mhuang
 * @date 03-11-2024
*/

const DebtPayoffTool = require('./debt_payoff_tool_page.js')
const MXPSignUp = require('../../acx_auth/main/sign_up/sign_up_page.js')
const utils = require('../../../utils/utils.js')

class DebtPayoffCalculatorMXPPage extends DebtPayoffTool {

    get pagePath() { return '/debt-checkup' }
    get button() { return $('[data-testid=value-prop-button-1pqcWIpLZnX2fZgL6bAoiB]') } //Required data-testid
    get redirectionWaitElement() { return $('//p[text()="Get started"] | //button[text()="Continue"]') } //This will be deleted next week after release

    get pageInfo() {
        return {
            title: 'Debt Payoff Calculator' + this.titleSuffix
        }
    }

    get signUpUrl() { return `https://login-achieve-${utils.getEnvFixed()}.ffngcp.com/u/signup` }

    async isDisplayed() {
        await browser.waitForUrl(this.pagePath)
        await this.redirectionWaitElement.isDisplayed()
    }

    async validateSignUpCTA() {
        const signUpPage = await this.navigateToSignUp()
        await signUpPage.isDisplayed()
    }

    async navigateToSignUp() {
        if (await this.button.isExisting()) {
            this.logger.log('Debt-checkup | navigateToSignUp | Clicking on Sign up button')
            await this.button.scrollIntoView({ block: 'center' })
            await (await this.button).click()
        }
        return new MXPSignUp()
    }
}

module.exports = DebtPayoffCalculatorMXPPage