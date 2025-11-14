/**
* @author mhuang
* @date 01-30-2023
*/

const contentful = require('../../../utils/contentful')

class EmployeeStoriesCloser {    
    async getCloserContent() { return await contentful.getEntryText('1YovsmUELsTatz0qTvqqOG') }
    get closer() { return $('[data-testid="closer-fullbg-grid-item-text"] h3') }
    
    async validateContent() {
        await this.closer.validateText(await this.getCloserContent())
    }
}

module.exports = EmployeeStoriesCloser