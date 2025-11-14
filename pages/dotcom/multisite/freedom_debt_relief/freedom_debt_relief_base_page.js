/**
 * @author drodriguezFDR
 * @date 10-27-2025
 * */

const environmentService = require('@ffn/automation-core/utils/wdio/environment_service')
const AchieveBasePage = require('../../../achieve_base_page')
const urlData = require('../../../../data/url_data.js')

class FreedomDebtReliefBasePage extends AchieveBasePage {

    get titleSuffix() { return ' | Freedom Debt Relief' }

    get baseUrl() {
        return urlData.brand.fdr[environmentService.getEnvironment()]
    }

    constructor() {
        super()
    }

    //METHODS
    async navigate({ utms = '' } = {}) {
        await super.setDefaultBrowserSize()
        this.logger.log('Navigating to ' + this.baseUrl + this.pagePath + utms)
        await browser.url(this.baseUrl + this.pagePath + utms)
        await browser.waitForPageToLoad()
    }
}

module.exports = FreedomDebtReliefBasePage