/**
 * @author drodriguezFDR
 * @date 08-01-2022
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')

const HomePage = require('../../../../pages/dotcom/home/home_page')
const PoliciesPage = require('../../../../pages/dotcom/policies/policies_page.js')
const AboutUsPage = require('../../../../pages/dotcom/about_us/about_us_page.js')
const DebtResolvePage = require('../../../../pages/dotcom/products/debt_resolve/debt_resolve_page.js')
const HomeEquityPage = require('../../../../pages/dotcom/products/home_equity/home_equity_page.js')
const PersonalLoansPage = require('../../../../pages/dotcom/products/personal_loans/personal_loans_page.js')

describe('Sanity - Pages structure validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2517170
        this.currentTest.testId = 2517170
        this.tags = ['Achieve','sanity']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Sanity - Pages structure test', async () => {
        const pages = [
            new HomePage(),
            new PoliciesPage(),
            new AboutUsPage(),
            new DebtResolvePage(),
            new HomeEquityPage(),
            new PersonalLoansPage(),
            //new Error404Page(),
            //new Error500Page()
        ]

        for(const page of pages){
            await page.navigate()            
            await page.validatePageStructure(true, false)            
        }
    })
})