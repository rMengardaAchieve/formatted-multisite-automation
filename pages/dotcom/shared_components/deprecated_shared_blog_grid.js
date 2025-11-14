/**
* @author mhuang
* @date 03-06-2023
*/

const BasePage = require('../dotcom_base_page.js')
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args))
class SharedBlogGrid extends BasePage {
    get articleLinks() { return $$('div[class*="CardArticle_card-container"] > div > div a') }
    get gridNextButton() { return $('[aria-label="Go to next page"]') }
    get gridTitle() { return $('[id="article_grid"]') }
    get gridPageLength() { return $$('ul[class*="ul"] li') }

    async validateArticles() {
        await browser.waitForPageToLoad()
        await this.gridTitle.scrollIntoView({ block: 'center' })
        let len = await this.gridPageLength.length - 2
        let urlArr = []

        for (let i = 0; i < len; i++) {
            let articleLinks = await this.articleLinks
            for (const link of articleLinks) {
                let href = (await link.getAttribute('href')).slice(1)
                let url = this.achieveBaseUrl + href
                urlArr.push(url)
            }

            await this.gridNextButton.scrollIntoView({ block: 'center' })
            let className = await (await this.gridNextButton).getAttribute('class')
            if (!(className.includes('Mui-disabled'))) {
                await (await this.gridNextButton).click()
                await browser.pause(1000)
            }
        }

        let isUrlsValid = true
        let urlResults = []

        for (let i = 0; i < urlArr.length; i++) {
            let url = urlArr[i]
            await browser.url(url)
            const currUrl = await browser.getUrl()

            const urlIsBad = (currUrl.includes('404') || currUrl.includes('500') || !this.urlValidator(url))
            if (urlIsBad) isUrlsValid = false
            urlResults.push({ url: url, isUrlBad: urlIsBad })
        }

        for (const urlResult of urlResults) {
            if (urlResult.isUrlBad) {
                this.logger.log(`The following url is broken: ${urlResult.url}`)
            }
        }
        await browser.addStep(`Checking all article links to see if any are broken ${JSON.stringify(urlResults)}`, isUrlsValid)
    }

    async urlValidator(url) {
        await browser.getUrl()
        try {
            const response = await fetch(url)
            return (response.status == 200)
        } catch (error) {
            return false
        }
    }
}

module.exports = SharedBlogGrid