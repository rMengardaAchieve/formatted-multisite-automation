/**
* @author mhuang
* @date 03-27-23
*/

const SharedAppCloser = require('../shared_components/shared_app_closer.js')
const contentful = require('../../../utils/contentful.js')

class GoodCloser extends SharedAppCloser {    
    // contentful db
    async titleContent() { return contentful.getEntryText('1AlxZI9ltjR49gx4omcV6X') }
    async descriptionContent() { return contentful.getEntryText('3rc5AYXcWp4sDonirtuoIN') }

    //unique selectors
    get title() { return $('[data-testid="closer-fullbg-text-container"] h2') }
    get description() { return $('[data-testid="closer-fullbg-text-container"] p') }

    async validateContent() {
        await this.title.scrollIntoView()
        let title = (await this.titleContent())
        title = title.replace(/[\r\n]+/g, ' ')
        title = title.replace('  ', ' ')
        await this.title.validateText(title)
        await this.description.validateText(await this.descriptionContent())
    }
    
}

module.exports = GoodCloser