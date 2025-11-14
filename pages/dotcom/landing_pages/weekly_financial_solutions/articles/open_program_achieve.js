/**
 * @author drodriguezFDR
 * @date 05-26-2025
 * */

const { BRAND_ACHIEVE } = require('../../../../../data/constants/brand.js')
const LXEstimatedDebtPage = require('../../../../external_sites/lx/lx_estimated_debt_page.js')
const ArticleBasePage = require('./article_base_page.js')

class WFSOpenProgramAchievePage extends ArticleBasePage {

    get genericLinkText() { return 'Achieve' }
    get defaultPagePath() { return `${super.pagePath}/open-program-adr` }

    get sites() {
        return {
            default: {
                pagePath: `${this.defaultPagePath}-5`,
                links: [
                    {
                        linkText: this.genericLinkText,
                        expectedPage: this.adrNativeEstimatedPage,
                        isBlank: true
                    },
                    {
                        linkText: 'Click on your state in the map below',
                        expectedPage: this.adrNativeEstimatedPage,
                        isBlank: true
                    },
                    {
                        linkText: null,
                        expectedPage: this.adrNativeEstimatedPage,
                        isBlank: false
                    },
                ]
            }
        }
    }

    constructor() {
        super()
        this.adrNativeEstimatedPage = new LXEstimatedDebtPage({ campaign: 'native', brand: BRAND_ACHIEVE })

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

module.exports = WFSOpenProgramAchievePage