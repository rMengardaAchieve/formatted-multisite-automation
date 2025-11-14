/**
 * @author drodriguezFDR
 * @date 04-01-2025
*/

module.exports = {

    /**
     * Will create a new instance of given page and run ADA tests with the given testName
     * @param {Class} Page 
     * @param {String} testName 
     */
    async runAdaTest(Page, testName = 'Unnamed') {
        const page = new Page()
        await page.navigate()
        await page.isPageDisplayed()
        await page.runAccessibilityTest(testName)
    }
}
