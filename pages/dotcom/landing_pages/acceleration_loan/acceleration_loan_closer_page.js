/**
* @author rmengarda
* @date 06-05-2025
*/

const SharedCloserStatement = require('../../shared_components/shared_closer_statement_page.js')

class AccelerationLoanCloser extends SharedCloserStatement {
    // contentful db
    get getCloserTitleEntryID() { return '49NT5gCr5rMZpNd4jrDeN0' }

    // overwritten methods
    async validateContent() {
        await this.isDisplayed()
        await this.title.validateText(await this.getStartedTitleContent())
    }
}

module.exports = AccelerationLoanCloser