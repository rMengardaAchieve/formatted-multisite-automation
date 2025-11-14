/**
 * @author drodriguezFDR
 * @date 05-26-2025
 * */

const WeeklyFinancialBasePage = require('../weekly_financial_base_page.js')

class WFSArticleBasePage extends WeeklyFinancialBasePage {

    get pagePath() { return '/a' }
    get articleTitle() { return $('[data-testid=post-render-title]') }
    get getAllLinks() { return $$('//a') }
    get dialogContainer() { return $('[class*=MuiDialog-container]') }
    get closeDialog() { return $('div[role=dialog] button > svg') }

    constructor() {
        super()
        this._expectedLinks = [] // To be overwritten on each page
    }

    //METHODS
    async isPageDisplayed() {
        await this.articleTitle.waitForDisplayed()
    }

    async verifyGenericGlobalLinksAndUtms({ usedParameters = [] }) {
        let allLinks = await this.getAllLinks
        await browser.addStep('Verifying page links are expected', allLinks.length == this._expectedLinks.length)
        for (let [index, link] of allLinks.entries()) {
            await link.waitForClickable()
            if (this._expectedLinks[index].linkText != null) await link.validateText(this._expectedLinks[index].linkText)
            let attrLink = await link.getAttribute('href')
            // Clicking on link and going to new tab
            if (await this.dialogContainer.isDisplayed()) {
                await this.closeDialog.waitForDisplayed()
                await this.closeDialog.click()
                await link.jsClick()
            } else {
                await link.jsClick()
            }

            if (this._expectedLinks[index]?.isBlank) await this.goToBrowserTab(1)

            await browser.waitForUrl(attrLink)

            //Verifying UTMs parameters on new tab and expected page
            await this.verifyUtmsOnCurrentTab(this._expectedLinks[index].expectedPage, usedParameters)
            if (this._expectedLinks[index]?.isBlank) {
                await browser.closeWindow()
                await this.goToBrowserTab(0)
            } else {
                await browser.back()
            }
        }
    }

    async verifyUtmsOnCurrentTab(expectedInstancedPage, usedParameters) {
        await expectedInstancedPage.isPageDisplayed()
        await super.validateUrlParameters(usedParameters)
    }
}

module.exports = WFSArticleBasePage