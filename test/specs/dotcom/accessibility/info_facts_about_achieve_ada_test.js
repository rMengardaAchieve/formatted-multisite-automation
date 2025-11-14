/**
 * @author drodriguezFDR
 * @date 04-01-2025
*/

const InfoFactsPage = require('../../../../pages/dotcom/info_facts_about_achieve/info_facts_about_achieve_base_page.js')
const { runAdaTest } = require('./base_test/ada_base_test.js')

describe('Validate ADA in Info Facts About Achieve Page', function () {

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/16286014
        this.currentTest.testId = 16286014
        this.tags = ['achieve', 'ada', 'accessibility']
    })

    it('Info Facts About Achieve Page - Accessibility Test', async () => {
        await runAdaTest(InfoFactsPage, 'info_facts_about_achieve_page')
    })
})