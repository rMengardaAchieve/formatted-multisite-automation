/**
 * @author rmengarda
 * @date 05-16-2025
*/

const contentful = require('../../../../utils/contentful.js')
const LandingPageSlider = require('../../shared_components/shared_landing_page_slider_page.js')

class DebtConsolidationMPNBSlider extends LandingPageSlider {
    async getSliderTitleContent() { return await contentful.getEntryText('RZVhaNEE2LN1vbK2or0d3') }
    async getSliderCard1() { return await contentful.getEntryText('5xNU0y9zbEArOEoEzN2NIq') }
    async getSliderCard2() { return await contentful.getEntryText('7nSIZptetA3BP6duoFqoxS') }
    async getSliderCard3() { return await contentful.getEntryText('bcdHwXtzyNoik7OOvJWJZ') }
    async getSliderConfig() { return await contentful.getEntryText('7oaNsE8Q6sLz13Mt93Lr2t') }
}

module.exports = DebtConsolidationMPNBSlider