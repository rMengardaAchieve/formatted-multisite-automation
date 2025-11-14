/**
 * @author drodriguezFDR
 * @date 08-04-2023
*/

class MpExperimentalPage {

    get pagePath() { return '/get-started/' }
    get headerSection() { return $('[data-testid="page-header"]') }
    get footerSection() { return $('[data-testid="footer-links"]') }

    async isPageDisplayed() {
        await browser.waitUntil(async () => { return (await browser.getUrl()).includes(this.pagePath) })
        await this.headerSection.waitForDisplayed()
        await this.footerSection.waitForDisplayed()
    }

}

module.exports = MpExperimentalPage