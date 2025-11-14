/**
 * @author mhuang
 * @date 02-13-2023
 */

const allureReporter = require('@wdio/allure-reporter').default

const LicensesPage = require('../../../../pages/dotcom/licenses/licenses_page.js')
const PoliciesPage = require('../../../../pages/dotcom/policies/policies_page.js')
const argv = require('yargs').argv

describe(`${argv.env + ' ' + argv.browser} ACX - Legal Pages`, function () {

    beforeEach(async function () {
        // Test case: https://ffn.testrail.io/index.php?/cases/view/2435687
        this.currentTest.testId = 2435687
        this.tags = ['Achieve', 'visual']
        allureReporter.addDescription('Achieve-Visual Validation')
    })

    it('Achieve - Visual Test - Legal pages', async () => {
        const pages = [
            new LicensesPage(),
            new PoliciesPage()
        ]

        for (const page of pages) {
            await page.navigate()
            await page.scrollThroughPageToGetElementsLoaded()
            await browser.takeSnapshot('/' + (await browser.getUrl()).split('/').pop())
        }
        await browser.validateSnapshots()
    })
})
