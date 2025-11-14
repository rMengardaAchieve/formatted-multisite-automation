/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const LandingPageStatement = require('../../shared_components/shared_landing_page_statement_page.js')

class DebtResolutionStatement extends LandingPageStatement {
    // contentful db
    async getHeroTitleContent() { return await contentful.getEntryText('ER4r9hqaONfncj3A2vnVs') }
    async getHeroSubtitleContent() { return await contentful.getEntryText('2LfhFaxch92yLu11Onqtid') }
}

module.exports = DebtResolutionStatement