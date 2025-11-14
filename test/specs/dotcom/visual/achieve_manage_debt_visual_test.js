/**
 * @author mhuang
 * @date 04-10-23
 */

const allureReporter = require('@wdio/allure-reporter').default

const DebtConsolidationPage = require('../../../../pages/dotcom/debt_consolidation/debt_consolidation_page.js')
const DebtPayoffCalculatorPage = require('../../../../pages/dotcom/debt_payoff_calculator/debt_payoff_calculator_page.js')
const GoodPage = require('../../../../pages/dotcom/good_app/good_page.js')
const DebtResolvePage = require('../../../../pages/dotcom/products/debt_resolve/debt_resolve_page.js')
const argv = require('yargs').argv

describe(`${argv.env + ' ' + argv.browser} ACX - Manage Debt Pages`, function () {

    beforeEach(async function () {
        // Test case: https://ffn.testrail.io/index.php?/cases/view/2435691
        this.currentTest.testId = 2435691
        this.tags = ['Achieve', 'visual']
        allureReporter.addDescription('Achieve-Visual Validation')
    })

    it('Achieve - Visual Test - Manage Debt pages', async () => {
        const pages = [
            new DebtResolvePage(),
            new DebtConsolidationPage(),
            new GoodPage(),
            new DebtPayoffCalculatorPage(),
        ]

        for (const page of pages) {
            await page.navigate()
            await page.scrollThroughPageToGetElementsLoaded()
            await browser.takeSnapshot('/' + (await browser.getUrl()).split('/').pop())
        }
        await browser.validateSnapshots()
    })
})
