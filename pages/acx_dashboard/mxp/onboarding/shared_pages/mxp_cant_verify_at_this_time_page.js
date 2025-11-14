/**
 * @author drodriguezFDR
 * @date 04-19-2024
*/

const utils = require('../../../../../utils/utils')
const AcxMxpBasePage = require('../../acx_mxp_base_page')

class MXPCantVerifyAtThisTimePage extends AcxMxpBasePage {

    // Selectors
    get container() { return 'div[class*=CantVerifyAtThisTime_content-container]' }
    get title() { return $(`${this.container} > span[class*=ascendHeadingLg]`) }
    get text() { return $(`${this.container} > span[class*=ascendBodyMd]`) }
    get buttonCTA() { return $(`${this.container} > a`) }

    // Text
    get pageContent() {
        return {
            title: 'Sorry! We can\'t verify you at this time',
            text: 'Although we can\'t verify your info now, you can still explore other financial solutions.',
            btnText: 'Get debt help now'
        }
    }

    async isDisplayed() {
        await this.title.waitForDisplayed()
        await this.text.waitForDisplayed()
    }

    async isNotDisplayed() {
        await this.title.waitForDisplayed({ reverse: true })
        await this.text.waitForDisplayed({ reverse: true })
    }

    async validateModalContent() {
        await this.isDisplayed()
        await this.title.validateText(this.pageContent.title)
        await this.text.validateText(this.pageContent.text)
        await this.buttonCTA.validateText(this.pageContent.btnText)
    }

    async validateCloseCta() {
        await this.isDisplayed()
        await this.modalCloseBtn.click()
        await this.isNotDisplayed()
    }

    async validateCTA() {
        if (utils.isAchieveExecution()) {
            return await this.validateCTARedirectionToGrowth()
        } else {
            return await this.validateCTARedirectionToLX()
        }
    }

    async validateCTARedirectionToGrowth() {
        await this.buttonCTA.click()
        await this.isNotDisplayed()
        const MpExperimentalPage = require('../../../../external_sites/growth/mp_experimental_page.js')
        return new MpExperimentalPage()
    }

    async validateCTARedirectionToLX() {
        await this.buttonCTA.click()
        await this.isNotDisplayed()
        const LXInitialFlowPage = require('../../../../external_sites/lx/lx_estimated_debt_page.js')
        return new LXInitialFlowPage()
    }
}

module.exports = MXPCantVerifyAtThisTimePage