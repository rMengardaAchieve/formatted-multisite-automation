/**
* @author mhuang
* @date 03-27-23
*/

const BasePage = require('../dotcom_base_page.js')

class SharedAppCloser extends BasePage {
    get componentName() { return 'SharedAppCloser' }
    // element selectors
    get title() { return $('[data-testid="closer-app-title"]') }
    get description() { return $('[data-testid="closer-app-description"]') }

    async validateContent() {
        await this.title.scrollIntoView()
        await this.title.validateText(await this.titleContent())
        await this.description.validateText(await this.descriptionContent())
    }
}

module.exports = SharedAppCloser