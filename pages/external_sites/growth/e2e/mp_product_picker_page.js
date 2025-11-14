/**
 * @author drodriguezFDR
 * @date 02-15-2024
*/

const MpBasePage = require('./mp_base_page')

class MpProductPickerPage extends MpBasePage {

    get pagePath() { return `/${super.mpRoute}/product-picker` }
    get headerH1Title() { return $('[data-testid="picker-header"]') }

    async isDisplayed() {
        await this.headerH1Title.waitForExist()
        await this.headerH1Title.waitForDisplayed()
    }

}

module.exports = MpProductPickerPage