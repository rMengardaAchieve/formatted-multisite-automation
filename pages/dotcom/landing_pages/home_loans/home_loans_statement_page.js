/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const LandingPageStatement = require('../../shared_components/shared_landing_page_statement_page.js')

class HomeLoansStatement extends LandingPageStatement {
    // contentful db
    async getHeroTitleContent() { return await contentful.getEntryText('7e7uzrcbdoFudqvfa20LSN') }
    async getHeroSubtitleContent() { return await contentful.getEntryText('2Vj0ej6iplLsALyniwbNZ6') }
}

module.exports = HomeLoansStatement