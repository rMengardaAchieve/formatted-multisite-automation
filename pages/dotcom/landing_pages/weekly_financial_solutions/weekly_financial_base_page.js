/**
 * @author drodriguezFDR
 * @date 05-26-2025
 * */

const environmentService = require('@ffn/automation-core/utils/wdio/environment_service')
const AchieveBasePage = require('../../../achieve_base_page')
const urlData = require('../../../../data/url_data.js')

class WeeklyFinancialSolutionsBasePage extends AchieveBasePage {

    get baseUrl() {
        if (environmentService.isPrd) {
            return urlData.brand.wfs.prd
        } else {
            return urlData.brand.wfs.lowerEnv
        }
    }

    constructor() {
        super()
    }

    //METHODS
    async navigate({ pagePath = this._pagePath, utms = '' }) {
        await super.setDefaultBrowserSize()
        this.logger.log('Navigating to ' + this.baseUrl + pagePath + utms)
        await browser.url(this.baseUrl + pagePath + utms)
        await browser.waitForPageToLoad()
    }
}

module.exports = WeeklyFinancialSolutionsBasePage