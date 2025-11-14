/**
 * @author drodriguez
 * @date 07-22-2024
*/

const AchieveMxpBasePage = require('../../acx_mxp_base_page.js')
const MXPConfirmProfilePage = require('../confirm_profile/mxp_confirm_profile_page.js')

class MXPKbaVerifyPage extends AchieveMxpBasePage {
    get pagePath() { return `${super.pagePath}/onboarding/additional-info/verify` }
    get pageInfo() {
        return {
            title: 'MXP' + this.titleSuffix
        }
    }

    // Selectors
    get title() { return $('h1') }
    get subtitleCopy() { return $('[class*=VerifyProfileKba_copy] > span') }
    async getAnswerElemByText(questionNo, text) { return $(`//form/div[${questionNo}]//label[contains(.,"${text}")]/span[1]`) }
    get submitBtn() { return $('button[type=submit]') }

    async isDisplayed() {
        this.logger.log('isDisplayed | Verifying KBA Additional info is visible')
        await browser.waitForUrl(this.pagePath)
        await this.title.waitForDisplayed({ timeout: 10000 })
    }

    async fillFormUsingTextAswersAndGoToConfirmProfile(answers) {
        for (const [index, text] of answers.entries()) {
            await (await this.getAnswerElemByText(index + 1, text)).click()
        }
        await this.submitBtn.waitForClickable()
        await this.submitBtn.click()
        return new MXPConfirmProfilePage()
    }

}

module.exports = MXPKbaVerifyPage