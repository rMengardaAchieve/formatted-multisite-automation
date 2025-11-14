/**
 * @author rmengarda
 * @date 05-16-2025
*/

const contentful = require('../../../../utils/contentful.js')
const LandingPagePopup = require('../../shared_components/shared_landing_page_popup_page.js')

class DebtResolutionPopup extends LandingPagePopup {
    async getPopupTitleContent() { return await contentful.getEntryText('1SSSo0i4IL7rwGqN0udP2J') }
    async getPopupSubtitleContent() { return await contentful.getEntryText('36zzRBVmuDSO5kTzGOkL0h') }
    async getPopupButtonContent() { return await contentful.getEntryText('3aJcFBngdB2H9B98eQ4O7y') }

    async validateCTA() {
        await this.showPopup()
        await super.validateCTA()
    }
    //overwritten methods
    async validateContent() {
        await this.showPopup()
        await super.validateContent()
    }

}

module.exports = DebtResolutionPopup