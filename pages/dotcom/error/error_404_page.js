/**
 * @author drodriguezFDR
 * @date 07-18-2022
*/

const SharedErrorPage = require('../shared_components/shared_error_page.js')

class Error404Page extends SharedErrorPage {

    get pagePath() { return '/404' }

    get pageInfo() {
        return {
            title: 'Page Not Found' + this.titleSuffix
        }
    }

    //Data
    get errorTitleText() { return '404 - Page Not Found' }
    get errorSubtitleText() { return 'An unexpected error occurred' }
    get returnHomeButtonText() { return 'Take me back to Achieve.com' }

    //Methods
}

module.exports = Error404Page