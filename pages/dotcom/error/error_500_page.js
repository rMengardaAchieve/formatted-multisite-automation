/**
 * @author rshahbazian
 * @date 06-14-2022
*/

const SharedErrorPage = require('../shared_components/shared_error_page.js')

class Error500Page extends SharedErrorPage {

    get pagePath() { return '/error' } // Old path /500
    get pageInfo() {
        return {
            title: 'Internal Server Error' + this.titleSuffix
        }
    }

    //Data
    get errorTitleText() { return '500 - Internal Server Error' }
    get errorSubtitleText() { return 'An unexpected error occurred' }
    get returnHomeButtonText() { return 'Take me back to Achieve.com' }

    //Methods
}

module.exports = Error500Page