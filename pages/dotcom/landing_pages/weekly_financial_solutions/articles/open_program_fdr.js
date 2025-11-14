/**
 * @author drodriguezFDR
 * @date 05-26-2025
 * */

const { BRAND_FDR } = require('../../../../../data/constants/brand.js')
const LXEstimatedDebtPage = require('../../../../external_sites/lx/lx_estimated_debt_page.js')
const ArticleBasePage = require('./article_base_page.js')

class WFSOpenProgramFdrPage extends ArticleBasePage {

    get genericLinkText() { return 'Freedom Debt Relief' }
    get defaultPagePath() { return `${super.pagePath}/open-program-fdr` }
    getGenericSiteLinks(defaultCampaign = this.fdrTaboolaEstimatedPage) {
        return [
            {
                linkText: this.genericLinkText,
                expectedPage: defaultCampaign,
                isBlank: true
            },
            {
                linkText: 'Click on your state in the map below',
                expectedPage: defaultCampaign,
                isBlank: true
            },
            {
                linkText: null,
                expectedPage: defaultCampaign,
                isBlank: false
            },
        ]
    }

    get sites() {
        return {
            default: {
                pagePath: `${this.defaultPagePath}`,
                links: this.getGenericSiteLinks()
            },
            openProgram2: {
                pagePath: `${this.defaultPagePath}-2`,
                links: this.getGenericSiteLinks()
            },
            openProgram5: {
                pagePath: `${this.defaultPagePath}-5`,
                links: this.getGenericSiteLinks()
            },
            openProgram5v2: {
                pagePath: `${this.defaultPagePath}-5-test-5-2`,
                links: this.getGenericSiteLinks()
            }
        }
    }

    constructor() {
        super()
        this.fdrTaboolaEstimatedPage = new LXEstimatedDebtPage({ campaign: 'taboola', brand: BRAND_FDR })

        // Setting getters
        this._pagePath = this.sites.default.pagePath
        this._expectedLinks = this.sites.default.links

    }

    //METHODS
    /**
     * This page could contains different experiments. Use this to set the expected experiment
     * @param {*} sitesObj 
     */
    async setCurrentPage(sitesObj = this.sites.default) {
        this._pagePath = sitesObj.pagePath
        this._expectedLinks = sitesObj.links
    }

}

module.exports = WFSOpenProgramFdrPage