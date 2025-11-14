/**
 * @author drodriguezFDR
 * @date 06-02-2025
 * */

const AchieveDotcomBasePage = require('../../dotcom_base_page.js')
const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')
const HeaderComponentPage = require('./shared_components/header_component.js')
const FooterComponentPage = require('./shared_components/footer_component.js')
const urlData = require('../../../../data/url_data.js')

class FFNLandingBasePage extends AchieveDotcomBasePage {

    //get baseUrl() { return url_data.brand[utils.getBrandConfig()][environmentUtil.getEnvironment()] }
    get baseUrl() { return urlData.brand.ffn[environmentUtil.getEnvironment()] }
    get pagePath() { return '/l' }

    constructor() {
        super()
        this.headerComponent = new HeaderComponentPage()
        this.footerComponent = new FooterComponentPage()
    }

    //METHODS
    async verifyFooterUtms(expectedParameters) {
        await this.footerComponent.verifyFooterLinksVerifyingUtms(expectedParameters, this.validateUrlParameters.bind(this))
    }

}

module.exports = FFNLandingBasePage