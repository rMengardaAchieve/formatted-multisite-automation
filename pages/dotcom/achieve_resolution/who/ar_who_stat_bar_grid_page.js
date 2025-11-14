/**
 * @author mhuang
 * @date 10-23-23
*/

const contentful = require('../../../../utils/contentful.js')

class ARStatBarGrid {
    async getTrustMarkersContent() { return await contentful.getEntryText('7k6DMjCL21kV6Y31tumTxr') }
    
    get graphGridEyebrow() { return ('[data-testid="graph-grid-eyebrow"]') }
    get graphGridHeading() { return ('[data-testid="graph-grid-heading"]') }
    get graphGridSubheading() { return ('[data-testid="graph-grid-sub-heading"]') }

}

module.exports = ARStatBarGrid