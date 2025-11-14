/**
 * @author drodriguezFDR
 * @date 06-02-2025
 * */

const AchieveDotcomBasePage = require('../../dotcom_base_page.js')
const HeaderComponentPage = require('./shared_components/header_component.js')
const FooterComponentPage = require('./shared_components/footer_component.js')

class AchieveAdvertorialBasePage extends AchieveDotcomBasePage {

    get pagePath() { return '/a' }

    constructor() {
        super()
        this.headerComponent = new HeaderComponentPage()
        this.footerComponent = new FooterComponentPage()
    }

    //METHODS

}

module.exports = AchieveAdvertorialBasePage