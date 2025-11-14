/**
* @author mhuang
* @date 09-16-2024
*/

const contentful = require('../../../../utils/contentful.js')
const SharedProductDetails = require('../../shared_components/shared_product_details_page.js')

class ResolveDebtProductDetails extends SharedProductDetails {
    get defaultStickyTabsIndex() { return 1 }
    async getTitleContent() { return await contentful.getEntryText('6Jfdhdd8pMvoFSSUiD1KRx') }
    async getEyebrowContent() { return await contentful.getEntryText('7urdXzXghOxPU7ITU6aFk') }
    async getGridContent() { return await contentful.getEntryText('1zGM5q74vwLLtvqkM84LDl') }
}

module.exports = ResolveDebtProductDetails