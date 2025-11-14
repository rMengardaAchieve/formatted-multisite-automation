/**
 * @author drodriguezFDR
 * @date 08-11-2023
*/
const ErrorTemplatePage = require('./error_base_page.js')

class Error500Page extends ErrorTemplatePage {

    constructor() {
        super()
    }
    
    get pagePath() { return '/signin/500' }

    //Content
    get titleContent() { return '500 - Internal Server Error' }
    get subtitleContent() { return 'An unexpected error occurred' }
    get btnContent() { return 'Take me back to Achieve.com' }

    //Methods (500 methods Only)

}

module.exports = Error500Page