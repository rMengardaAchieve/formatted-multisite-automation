/**
 * @author drodriguez
 * @date 10-30-2025
*/

const contentful = require('../../../../../utils/contentful.js')
const FDRValuePropsComponent = require('../components/fdr_value_props_component.js')

class ContactPageSecondValuePropsSection extends FDRValuePropsComponent {

    get section() { return $('(//section[@data-testid="ValueProps_section"])[2]') } // Replacing section container locator
    // Content
    async getEyebrowText() { return await contentful.getEntryText('613ozOHGF2vOnFND38rxEW') }
    async getTitleText() { return await contentful.getEntryText('6wwQ8vwnMx7qSTRUafeJYL') }
    async getSubtitleText() { return await contentful.getEntryText('29pY3O2o2FeuvotAtmHW2M') }
    async getGrid() { return await contentful.getEntryText('5eVZ5APuTJrOp4m8qtgVhB') }
    async getButton() { return await contentful.getEntryText('1f4qQR45FNmQgFCdlfLE7B') }

}

module.exports = ContactPageSecondValuePropsSection