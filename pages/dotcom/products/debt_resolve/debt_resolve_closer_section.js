/**
* @author mhuang
* @date 09-16-2024
*/

const contentful = require('../../../../utils/contentful')
const SharedARCloser = require('../../shared_components/shared_ar_closer')

class ResolveDebtCloser extends SharedARCloser {
    // contentful
    async titleContent() { return await contentful.getEntryText('nV7gycVNyW0mrP4v2NdJc') }
    async eyebrowContent() { return await contentful.getEntryText('1AyHpoaHLY3AOaDuGgzILX') }
    async gridContent() { return await contentful.getEntryText('2Vx2nXo7IjA99dK78jo2XR') }
    async buttonContent() { return await contentful.getEntryText('1II8nLjNvlnZZpQ4aUx5wS') }
}

module.exports = ResolveDebtCloser