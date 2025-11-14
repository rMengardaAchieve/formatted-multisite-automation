/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const LandingPageStatement = require('../../shared_components/shared_landing_page_statement_page.js')

class PersonalLoansStatement extends LandingPageStatement {
    // contentful db
    async getHeroTitleContent() { return await contentful.getEntryText('5Qjt7NzNW4WQLtRg59t2LO') }
    async getHeroSubtitleContent() { return await contentful.getEntryText('77LkvPdTmz0wzMCYQ8e8la') }
}

module.exports = PersonalLoansStatement