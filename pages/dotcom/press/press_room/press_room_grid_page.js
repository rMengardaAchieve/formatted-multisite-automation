/**
* @author mhuang
* @date 01-10-2023
*/

const utils = require('../../../../utils/utils.js')
const DotcomBasePage = require('../../dotcom_base_page')
class PressRoomGrid extends DotcomBasePage {
    get pressGridTitle() { return $('[data-testid="press-grid-title"]') }
    get pressGridFilter() { return $('div[aria-haspopup="listbox"]') }
    get pressGridFilterText() { return $('div[aria-haspopup="listbox"] p') }
    get firstPressCardStoryType() { return $('[data-testid="pill"]') }
    //Keeping previous links locator until ACX-5136 is resolved:: $$('a[class^="CardPress_anchor-links"]') }
    get pressGridArticlesLink() { return $$('a[class*="text-black"]') }
    get pressGridNextButton() { return $('button[aria-label*="Go to next page"]') }
    get pressGridLength() { return $$('ul[class*="MuiPagination-ul"] li') }
    get pressGridNavButtons() {
        return $$(
            'ul[class*="MuiPagination-ul"] li button'
        )
    }
    //Content
    get filters() {
        return ['All news types', 'Press Releases', 'In the News', 'Executive Insights', 'Data & Analytics']
    }

    async isDisplayed() {
        await this.firstPressCardStoryType.waitForExist()
        await this.firstPressCardStoryType.waitForDisplayed()
    }

    async validateOpenBehavior() {
        await this.pressGridTitle.scrollIntoView({ block: 'center' })
        await this.clickWithFallback(this.pressGridFilter)

        await browser.keys(['Down arrow', 'Enter'])
        await this.clickWithFallback(this.pressGridFilter)
        await browser.keys(['Down arrow', 'Enter'])

        //Waiting for grid filter and card loading
        await this.waitForFilterByText(this.filters[2])
        await this.waitForFirstCardType(this.filters[2])

        await this.clickWithFallback(await this.pressGridArticlesLink[0])
        let handles = await browser.getWindowHandles()
        this.logger.log('Testing if browser contains two tabs')
        await expect(handles.length).toBe(2)
    }

    async waitForFilterByText(filter) {
        await browser.waitUntil(async () => {
            return await (await this.pressGridFilterText).getText() == filter
        })
    }

    async waitForFirstCardType(cardType) {
        await browser.waitUntil(async () => {
            return await (await this.firstPressCardStoryType).getText() == utils.capitalizeEachWord(cardType)
        })
    }

    async validateArticles() {
        await this.pressGridTitle.scrollIntoView({ block: 'center' })
        const lastNavGridButtons = await this.pressGridNavButtons
        const lastNavGridButton = lastNavGridButtons[lastNavGridButtons.length - 2]
        const numOfGridPages = Number(await lastNavGridButton.getText())

        let brokenLinks = []
        for (let i = 1; i < numOfGridPages; i++) {
            let linkElements = await this.pressGridArticlesLink

            linkElements.forEach(async (link) => {
                let url = await link.getAttribute('href')
                if (!(url.includes('http'))) {
                    url = this.achieveBaseUrl + '/' + url.slice(1)
                }

                if (!await utils.urlValidator(url)) {
                    this.logger.log(`Link: ${url} is broken`)
                    brokenLinks.push(url)
                } else {
                    this.logger.log(`Link: ${url} is working normally`)
                }
            })
            let currentUrl = await browser.getUrl()
            let pageUrl = new URL(currentUrl)
            pageUrl.searchParams.set('page', i + 1)
            await browser.url(pageUrl.toString())
        }
        await browser.addStep(`Validate there are no broken links ${brokenLinks}`, brokenLinks.length == 0)
    }

}

module.exports = PressRoomGrid
