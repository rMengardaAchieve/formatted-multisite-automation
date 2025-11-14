/**
 * @author mhuang
 * @date 01-31-2023
*/

const EmployeeStories = require('../../../../pages/dotcom/employee_stories/employee_stories_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')

describe('Employee Stories structure validation', function () {
    this.retries(1) 

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3838366
        this.currentTest.testId = 3838366
        this.tags = ['Achieve', 'structure', 'Employee Stories']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Employee Stories - Page structure test', async () => {
        const employeeStoriesPage = new EmployeeStories()
        await employeeStoriesPage.navigate()
        await employeeStoriesPage.validatePageStructure(false)
    })
})