/**
 * @author drodriguezFDR
 * @date 08-11-2023
*/
const ErrorTemplatePage = require('./error_base_page.js')

class Error404Page extends ErrorTemplatePage {

    constructor() {
        super()
    }
    
    get pagePath() { return '/signin/404' }

    //Content
    get titleContent() { return '404 - Page Not Found' }
    get subtitleContent() { return 'An unexpected error occurred' }
    get btnContent() { return 'Take me back to Achieve.com' }

    //Methods (404 methods Only)
}

module.exports = Error404Page