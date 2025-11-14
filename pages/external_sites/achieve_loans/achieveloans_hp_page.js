/**
 * @author drodriguezFDR
 * @date 04-10-2023
*/

class AchieveLoansHomePage {

    get pageUrl() { return 'https://www.achieveloansservicing.com/' }

    async isDisplayed() {
        await browser.waitForUrl(this.pageUrl)
    }

}
module.exports = AchieveLoansHomePage