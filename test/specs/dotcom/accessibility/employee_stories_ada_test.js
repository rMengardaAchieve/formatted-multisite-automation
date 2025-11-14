/**
 * @author mhuang
 * @date 12-21-2023
*/

const EmployeeStoriesPage = require('../../../../pages/dotcom/employee_stories/employee_stories_page.js')

describe('Validate ADA in Employee Stories Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8280552
        this.currentTest.testId = 8280552
        this.tags = ['achieve','ada','accessibility']
    })

    it('Employee Stories Page - Accessibility Test', async () => {
        const employeeStoriesPage = new EmployeeStoriesPage()
        await employeeStoriesPage.navigate()
        await employeeStoriesPage.runAccessibilityTest('employee_stories')
    })
})