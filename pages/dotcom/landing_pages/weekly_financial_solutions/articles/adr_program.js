/**
 * @author drodriguezFDR
 * @date 05-26-2025
 * */

const { BRAND_ACHIEVE } = require('../../../../../data/constants/brand.js')
const LXEstimatedDebtPage = require('../../../../external_sites/lx/lx_estimated_debt_page.js')
const ArticleBasePage = require('./article_base_page.js')

class WfsADRProgramPage extends ArticleBasePage {

    get genericLinkText() { return 'Achieve' }
    get defaultPagePath() { return `${super.pagePath}/adr-program` }

    get sites() {
        return {
            default: {
                pagePath: `${this.defaultPagePath}`,
                links: [
                    {
                        linkText: this.genericLinkText,
                        expectedPage: this.adrEstimatedPage,
                        isBlank: true
                    },
                    {
                        linkText: this.genericLinkText,
                        expectedPage: this.adrEstimatedPage,
                        isBlank: true
                    },
                    {
                        linkText: this.genericLinkText,
                        expectedPage: this.adrEstimatedPage,
                        isBlank: true
                    },
                    {
                        linkText: this.genericLinkText,
                        expectedPage: this.adrEstimatedPage,
                        isBlank: true
                    },
                    {
                        linkText: 'Get started today',
                        expectedPage: this.adrEstimatedPage,
                        isBlank: true
                    }
                ]
            }
        }
    }

    constructor() {
        super()
        this.adrEstimatedPage = new LXEstimatedDebtPage({ brand: BRAND_ACHIEVE })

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

module.exports = WfsADRProgramPage