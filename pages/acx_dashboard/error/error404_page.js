/**
 * @author drodriguezFDR
 * @date 10-25-2023
*/
const ErrorTemplatePage = require('./error_base_page.js')

class Error404Page extends ErrorTemplatePage {

    constructor() {
        super()
    }

    get pagePath() { return super.siteInfo.appRootPath + '/404' }

    //Content
    get titleContent() { return '404 - Page Not Found' }
    get subtitleContent() { return 'An unexpected error occurred' }

    //Methods (404 methods Only)
}

module.exports = Error404Page