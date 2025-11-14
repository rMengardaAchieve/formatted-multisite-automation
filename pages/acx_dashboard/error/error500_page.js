/**
 * @author drodriguezFDR
 * @date 10-25-2023
*/
const ErrorTemplatePage = require('./error_base_page.js')

class Error500Page extends ErrorTemplatePage {

    constructor() {
        super()
    }

    get pagePath() { return super.siteInfo.appRootPath + '/500' }

    //Content
    get titleContent() { return '500 - Internal Server Error' }
    get subtitleContent() { return 'An unexpected error occurred' }

    //Methods (500 methods Only)

}

module.exports = Error500Page