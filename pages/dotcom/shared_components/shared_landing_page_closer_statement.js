/**
* @author rmengarda
* @date 05-21-25
*/
const BasePage = require('../dotcom_base_page.js')

class SharedCloserStatement extends BasePage {
    get componentName() { return 'SharedCloserStatement' }

    // selectors
    get closerStatement() { return $('[data-testid="problem-statement-title-text"]') }

    async validateContent() {
        await this.closerStatement.scrollIntoView()
        await this.closerStatement.validateText((await this.getCloserStatement()).trim())
    }
}

module.exports = SharedCloserStatement