/**
 * @author drodriguezFDR
 * @date 07-04-2025
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')

module.exports = {

    /**
     * This method will try to click on the sent element and wait to the expectedUrl. If this fail will refresh the page and make a new 
     * attemp. We can send a second element (elementToHoverBeforeClick) if needed. This method is used on WWW header/footer navigation 
     * test where for some unknown reason the click or jsClick is not working but we cannot reproduce this issue manually. 
     * @param {*} element locator to click
     * @param {*} expectedUrl Expected url once clicked on the locator
     * @param {*} param2 {attemps/currentAttemp to handle the reuse method. elementToHoverBeforeClick (element),
     * scrollY to handle moveTo where sometimes is going a few px after element scroll, initialUrl optional string to refresh the page
     * where click did not work}
     */
    async tryToClickOrRefreshBeforeNewAttempt(element, expectedUrl,
        { attempts = 3, currentAttempt = 1, elementToHoverBeforeClick = null, scrollY = -40, initialUrl = null } = {}
    ) {

        if (initialUrl == null) initialUrl = await browser.getUrl() // Setting current url 
        let urls = [expectedUrl]
        if (expectedUrl.includes('#')) urls = expectedUrl.split('#')

        if (currentAttempt <= attempts) {
            logger.log(`tryToClickOrRefreshBeforeNewAttempt | Trying to click link ${await (await element.getText())}. Attempt ${currentAttempt}`)
            if (currentAttempt > 1) {
                logger.log(`tryToClickOrRefreshBeforeNewAttempt | Refreshing site to ${initialUrl}`)
                await browser.url(initialUrl)
            }

            try {
                if (elementToHoverBeforeClick != null) {
                    // We use this usually for header menu where need to hover before click
                    await elementToHoverBeforeClick.waitForDisplayed()
                    await elementToHoverBeforeClick.moveTo()
                }
                await element.waitForDisplayed()
                await element.moveTo({ y: scrollY })
                await element.waitForClickable()
                await element.click()
                logger.log(`tryToClickOrRefreshBeforeNewAttempt | Waiting for url to contains ${expectedUrl}`)

                // Check if URL changed or new tab opened
                await browser.waitUntil(
                    async () => {
                        const currentUrl = await browser.getUrl()
                        const handles = await browser.getWindowHandles()
                        return currentUrl !== initialUrl || handles.length > 1
                    },
                    {
                        timeoutMsg: 'Timeout: URL did not change and no new tab was opened.'
                    }
                )

                const handles = await browser.getWindowHandles()
                if (handles.length > 1) {
                    logger.log('tryToClickOrRefreshBeforeNewAttempt | Switching to new tab')
                    await browser.switchToWindow(handles[handles.length - 1])
                }

                if (urls.length > 1) {
                    // Handling links with anchors
                    await browser.waitForUrl(urls[0])
                    await browser.waitForUrl(urls[1])
                } else {
                    await browser.waitForUrl(expectedUrl)
                }
            } catch (e) {
                await this.tryToClickOrRefreshBeforeNewAttempt(element, expectedUrl,
                    {
                        attempts: attempts, currentAttempt: currentAttempt + 1, initialUrl: initialUrl,
                        scrollY: scrollY, elementToHoverBeforeClick: elementToHoverBeforeClick
                    }
                )
            }
        } else {
            let text = await (await element).getText()
            throw new Error('tryToClickOrRefreshBeforeNewAttempt | We were not able to click the element ' +
                `"${text}" and expectedUrl: ${expectedUrl}, successfully`)
        }
    }

}