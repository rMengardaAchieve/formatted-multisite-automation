/**
 * @author mhuang
 * @date 07-26-2022
 */

const allureReporter = require('@wdio/allure-reporter').default

const HomePage = require('../../../../pages/dotcom/home/home_page')
const argv = require('yargs').argv

describe(`${argv.env + ' ' + argv.browser} ACX - Homepage`, function () {

    beforeEach(async function () {
        // Test case: https://ffn.testrail.io/index.php?/cases/view/2435686
        this.currentTest.testId = 2435686
        this.tags = ['Achieve', 'visual1']
        allureReporter.addDescription('Achieve-Visual Validation')
    })

    it('Achieve - Visual Test - Homepage', async () => {
        const pages = [
            new HomePage()
        ]

        for (const page of pages) {
            await page.navigate()
            await page.scrollThroughPageToGetElementsLoaded()
            await browser.takeSnapshot('/' + (await browser.getUrl()).split('/').pop())
        }
        await browser.validateSnapshots()
    })
})
