/**
 * @author drodriguezFDR
 * @date 07-25-2024
*/

class PXPReviewVerification {

    get pagePath() { return '/review-verification' }
    get title() { return $('[data-testid="review-verification-heading"]') }
    get continueBtn() { return $('[data-testid="submit-button"]') }

    async isDisplayed() {
        await browser.waitForUrl(this.pagePath)
        await this.title.waitForDisplayed()
        await this.continueBtn.waitForDisplayed()
    }

}

module.exports = PXPReviewVerification