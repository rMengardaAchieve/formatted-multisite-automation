/**
 * @author drodriguezFDR
 * @date 04-01-2025
*/

const DtiPage = require('../../../../pages/dotcom/tools/dti/dti_page.js')
const { runAdaTest } = require('./base_test/ada_base_test.js')

describe('Validate ADA in DTI Tool Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/16286013
        this.currentTest.testId = 16286013
        this.tags = ['achieve', 'ada', 'accessibility']
    })

    it('DTI Tool Page - Accessibility Test', async () => {
        await runAdaTest(DtiPage, 'dti_tool_page')
    })
})