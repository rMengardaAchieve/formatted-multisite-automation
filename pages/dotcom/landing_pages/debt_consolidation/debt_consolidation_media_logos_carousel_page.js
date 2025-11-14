/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedMediaLogosCarousel = require('../../shared_components/shared_landing_page_media_logos_carousel.js')

class DebtConsolidationMediaLogosCarousel extends SharedMediaLogosCarousel {
    async getMediaLogosGrid() { return await contentful.getEntryText('2GDxQdZ9cULbEnd2Tis4pZ') }
}

module.exports = DebtConsolidationMediaLogosCarousel