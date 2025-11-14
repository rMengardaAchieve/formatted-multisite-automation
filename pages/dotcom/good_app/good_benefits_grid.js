/**
* @author mhuang
* @date 03-24-23
*/

const SharedAppBenefitsGrid = require('../shared_components/shared_app_benefits_grid.js')
const contentful = require('../../../utils/contentful.js')

class GoodBenefitsGrid extends SharedAppBenefitsGrid {    
    // contentful db
    async gridContent() { return contentful.getEntryText('U1OoLCLnnPFPmfddN9iY7') }
}

module.exports = GoodBenefitsGrid