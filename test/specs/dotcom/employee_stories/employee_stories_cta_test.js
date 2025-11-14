/**
 * @author mhuang
 * @date 01-25-2023
*/

const EmployeeStories = require('../../../../pages/dotcom/employee_stories/employee_stories_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Employee Stories Page - CTA Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3838365
        this.currentTest.testId = 3838365
        this.tags = ['Achieve','Employee Stories', 'CTA']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Employee Stories Page - CTA Validation', async () => {
        const employeeStoriesPage = new EmployeeStories()

        await employeeStoriesPage.navigate()
        await employeeStoriesPage.validateCTA()
    })
})