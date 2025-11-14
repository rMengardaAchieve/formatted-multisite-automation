/**
 * @author drodriguezFDR
 * @date 07-22-2022
*/

const AboutUs = require('../../../../pages/dotcom/about_us/about_us_page.js')

describe('Validate ADA in About Us', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/2402070
        this.currentTest.ticket = 'https://billsdev.atlassian.net/browse/ACX-95'
        this.currentTest.testId = 2402070
        this.tags = ['achieve','ada','accessibility']
    })

    it('About Us - Accessibility Test', async () => {
        const aboutUsPage = new AboutUs()
        await aboutUsPage.navigate()
        await aboutUsPage.runAccessibilityTest('about_us')
    })
})