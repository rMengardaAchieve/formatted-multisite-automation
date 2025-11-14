/**
* @author mhuang
* @date 02-12-2024
*/

const BasePage = require('../dotcom_base_page.js')

class SharedMuiPagination extends BasePage {
    get componentName() { return 'SharedFaq' }
    // Selectors
    get paginationRoot() { return $('[class*="MuiPagination-root"]') }
    get prevButton() { return $('[class*="MuiPagination-root"] li:first-of-type > button') }
    get nextButton() { return $('[class*="MuiPagination-root"] li:last-of-type > button') }
    get paginationButtons() { return $$('[class*="MuiPagination-root"] li > button') }
    getPageRoute(useQSPagination = true) { return useQSPagination ? '&page=' : '/page/' }

    //Method
    async isComponentDisplayed() {
        await this.scrollThroughPageToGetElementsLoaded(true)
        await this.paginationRoot.waitForDisplayed()
    }

    async validateCTA(useQSPagination = true) {
        await this.isComponentDisplayed()
        const paginationButtons = await this.paginationButtons
        await (await this.paginationRoot).scrollIntoView()
        // scroll up so that the floating header won't cover the buttons
        // eslint-disable-next-line no-undef
        await browser.execute(() => window.scrollBy(0, -150))
        if (paginationButtons.length >= 4) {
            await browser.addStep('Validate the previous button is disabled on first page', !await this.prevButton.isClickable())
            await browser.addStep('Validate the next button is enabled on first page', await this.nextButton.isClickable())
            for (let i = 2; i < paginationButtons.length - 1; i++) {
                await paginationButtons[i].click()
                await browser.waitForUrl(this.getPageRoute(useQSPagination) + i) // Depending the page could be /page/${i} or ?page=${i}
                await this.isComponentDisplayed()
                await browser.addStep(`Validate the previous button is enabled on page button ${i}`, await this.prevButton.isClickable())
                if (i === paginationButtons.length - 2) {
                    await browser.addStep(`Validate the next button is disabled on the last page button ${i}`, !await this.nextButton.isClickable())
                } else {
                    await browser.addStep(`Validate the next button is enabled on page button ${i}`, await this.nextButton.isClickable())
                }
            }
        } else {
            await browser.addStep('Validate that the previous button is not clickable', !await this.prevButton.isClickable())
            await browser.addStep('Validate that the next button is not clickable', !await this.nextButton.isClickable())
        }
    }
}

module.exports = SharedMuiPagination
