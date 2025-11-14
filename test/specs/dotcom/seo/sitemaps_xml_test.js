/**
 * @author mhuang
 * @date 01-13-2023
*/

const SitemapXMLPage = require('../../../../pages/dotcom/seo/sitemaps_xml_page.js')

describe('Validate Sitemaps.xml', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3766903
        this.currentTest.testId = 3766903
        this.tags = ['sitemap', 'seo']
    })

    it('Sitemaps.xml - Content Validation', async () => {
        const sitemapsXMLPage = new SitemapXMLPage()
        await sitemapsXMLPage.navigate()
        await sitemapsXMLPage.validateContent()
    })
})