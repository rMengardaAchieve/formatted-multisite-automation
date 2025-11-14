/**
 * @author drodriguezFDR
 * @date 12-06-2024
*/

const { THIRTY_FIVE_SEC } = require('../../../data/constants/time')

class PXPReviewInformation {

    get pagePath() { return '/review' }
    get title() { return $('[data-testid="review-heading"]') }
    get editBtn() { return $('[data-testid=edit-button]') }
    get continueBtn() { return $('[data-testid="submit-button"]') }

    async isDisplayed() {
        await browser.waitForUrl(this.pagePath)
        await this.title.waitForDisplayed({ timeout: THIRTY_FIVE_SEC })
        await this.continueBtn.waitForDisplayed({ timeout: THIRTY_FIVE_SEC })
    }

}

module.exports = PXPReviewInformation