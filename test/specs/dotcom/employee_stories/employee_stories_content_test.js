/**
 * @author mhuang
 * @date 01-25-2023
*/

const EmployeeStories = require('../../../../pages/dotcom/employee_stories/employee_stories_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Employee Stories Page - Text Content Validation', function () {
    this.retries(2)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3838368
        this.currentTest.testId = 3838368
        this.tags = ['Achieve', 'Employee Stories', 'Text']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Employee Stories Page - Text Content Validation', async () => {
        const employeeStoriesPage = new EmployeeStories()

        await employeeStoriesPage.navigate()
        await employeeStoriesPage.validateStaticContent()
    })
})