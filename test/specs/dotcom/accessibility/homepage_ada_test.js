/**
 * @author drodriguezFDR
 * @date 07-11-2022
*/

const HomePage = require('../../../../pages/dotcom/home/home_page.js')

describe('Validate ADA in Homepage', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2235714
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-95'
        this.currentTest.testId = 2235714
        this.tags = ['achieve','ada','accessibility']
    })

    it('Homepage - Accessibility Test', async () => {
        const homePage = new HomePage()
        await homePage.navigate()

        //Validating HP accessibility
        await homePage.runAccessibilityTest('homepage')

    })
})