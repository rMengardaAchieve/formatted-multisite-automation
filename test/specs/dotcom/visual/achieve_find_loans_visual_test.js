/**
 * @author mhuang
 * @date 02-13-2023
 */

const allureReporter = require('@wdio/allure-reporter').default

const AccelerationLoan = require('../../../../pages/dotcom/acceleration_loan/acceleration_loan_page.js')
const HomeEquityLoanPage = require('../../../../pages/dotcom/products/home_equity/home_equity_page.js')
const PersonalLoanPage = require('../../../../pages/dotcom/products/personal_loans/personal_loans_page.js')
const argv = require('yargs').argv

describe(`${argv.env + ' ' + argv.browser} ACX - Find Loans Pages`, function () {

    beforeEach(async function () {
        // Test case: https://ffn.testrail.io/index.php?/cases/view/2435691
        this.currentTest.testId = 2435691
        this.tags = ['Achieve', 'visual']
        allureReporter.addDescription('Achieve-Visual Validation')
    })

    it('Achieve - Visual Test - Find Loans pages', async () => {
        const pages = [
            new PersonalLoanPage(),
            new HomeEquityLoanPage(),
            new AccelerationLoan(),
        ]

        for (const page of pages) {
            await page.navigate()
            await page.scrollThroughPageToGetElementsLoaded()
            await browser.takeSnapshot('/' + (await browser.getUrl()).split('/').pop())
        }
        await browser.validateSnapshots()
    })
})
