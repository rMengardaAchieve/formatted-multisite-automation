/**
 * @author drodriguezFDR
 * @date 08-01-2022
*/

const DebtResolvePage = require('../../../../pages/dotcom/products/debt_resolve/debt_resolve_page.js')
const HomeEquityPage = require('../../../../pages/dotcom/products/home_equity/home_equity_page.js')
const PersonalLoansPage = require('../../../../pages/dotcom/products/personal_loans/personal_loans_page.js')
const achieveData = require('../../../../data/dotcom/achieve_data.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('MP Sanity - Redirect validation', function () {

    this.retries(2)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2517168
        this.currentTest.testId = 2517168
        this.tags = ['Achieve', 'sanity', 'mpflow']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MP Sanity - Redirect test', async () => {

        const drPage = new DebtResolvePage()
        await drPage.navigate()
        await drPage.isDisplayed()
        let mpPage = await drPage.hero.validateHrefAndSubmit()
        await mpPage.verifyMpLandingPage(achieveData.products.drLoan, false)

        //Deleting cookies
        await browser.deleteCookies()

        const homeEquityPage = new HomeEquityPage()
        await homeEquityPage.navigate()
        await homeEquityPage.isDisplayed()
        mpPage = await homeEquityPage.hero.validateHrefAndSubmit()
        await mpPage.verifyMpLandingPage(achieveData.products.helLoan, false)

        //Deleting cookies
        await browser.deleteCookies()

        const personalLoansPage = new PersonalLoansPage()
        await personalLoansPage.navigate()
        await personalLoansPage.isDisplayed()
        mpPage = await personalLoansPage.heroSliderSection.validateHrefAndSubmit()
        await mpPage.verifyMpLandingPage(achieveData.products.personalLoan, false)
    })
})