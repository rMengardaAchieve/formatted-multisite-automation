/**
 * @author mhuang
 * @date 12-21-2023
*/

const ContactUsPage = require('../../../../pages/dotcom/contact_us/contact_us_page.js')

describe('Validate ADA in Contact Us Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8280518
        this.currentTest.testId = 8280518
        this.tags = ['achieve','ada','accessibility']
    })

    it('Contact Us Page - Accessibility Test', async () => {
        const contactUsPage = new ContactUsPage()
        await contactUsPage.navigate()
        await contactUsPage.runAccessibilityTest('contact_us')
    })
})