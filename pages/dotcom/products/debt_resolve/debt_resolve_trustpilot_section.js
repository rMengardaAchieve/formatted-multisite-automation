/**
* @author mhuang
* @date 09-16-2024
*/

const contentful = require('../../../../utils/contentful')
const SharedTrustpilot = require('../../shared_components/shared_trustpilot_page')

class ResolveDebtTrustPilot extends SharedTrustpilot {
    // contentful db
    async getTitleContent() { return await contentful.getEntryText('7hwZvLvz8ASu5nXWJ6OSvu') }
    async getEyebrowContent() { return await contentful.getEntryText('1iGmnzankQHsT7VsdpWyZg') }
}

module.exports = ResolveDebtTrustPilot