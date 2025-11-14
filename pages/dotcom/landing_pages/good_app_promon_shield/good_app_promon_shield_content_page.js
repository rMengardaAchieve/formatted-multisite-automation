/**
 * @author rmengarda
 * @date 05-16-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedLandingPageGoodAppErrorPage = require('../../shared_components/shared_landing_page_good_app_error_page.js')

class GoodAppPromonShieldPageContentPage extends SharedLandingPageGoodAppErrorPage {
    async getTitleContent() { return await contentful.getEntryText('qx8fin1twPJTNdrXowyku') }
    async getSubtitleContent() { return await contentful.getEntryText('1bGNUebw5qR3QPlw6WCXov') }
    async getErrorListContent() { return await contentful.getEntryText('57bVFfKI8eNgDSmwl60D5x') }
}

module.exports = GoodAppPromonShieldPageContentPage