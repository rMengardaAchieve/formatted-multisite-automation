/**
 * @author mhuang
 * @date 02-13-2023
 */

const allureReporter = require('@wdio/allure-reporter').default

const ArticlesPage = require('../../../../pages/dotcom/articles/articles_page.js')
const MoloPage = require('../../../../pages/dotcom/molo/molo_page.js')
const DTIPage = require('../../../../pages/dotcom/tools/dti/dti_page.js')
const argv = require('yargs').argv

describe(`${argv.env + ' ' + argv.browser} ACX - Be Savvy Pages`, function () {

    beforeEach(async function () {
        // Test case: https://ffn.testrail.io/index.php?/cases/view/2435689
        this.currentTest.testId = 2435689
        this.tags = ['Achieve', 'visual']
        allureReporter.addDescription('Achieve-Visual Validation')
    })

    it('Achieve - Visual Test - Be Savvy pages', async () => {
        const pages = [
            new ArticlesPage(),
            new MoloPage(),
            new DTIPage(),
        ]

        for (const page of pages) {
            await page.navigate()
            await page.scrollThroughPageToGetElementsLoaded()
            await browser.takeSnapshot('/' + (await browser.getUrl()).split('/').pop())
        }
        await browser.validateSnapshots()
    })
})
