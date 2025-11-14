/**
 * @author mhuang
 * @date 11-27-2023
*/

const BasePage = require('../dotcom_base_page.js')
const AccelerationLoanHeroV2 = require('./acceleration_loan_herov2_page.js')
const AccelerationLoanTrustmarkers = require('./acceleration_loan_trustmarkers_page.js')
const AccelerationLoanValueProps = require('./acceleration_loan_value_props_page.js')
const AccelerationLoanProductDetails = require('./acceleration_loan_product_details_page.js')
const AccelerationLoanVideoSection = require('./acceleration_loan_video_section_page.js')
const AccelerationLoanTrustpilot = require('./acceleration_loan_trustpilot_page.js')
const AccelerationLoanFaq = require('./acceleration_loan_faq_page.js')
const AccelerationLoanCloser = require('./acceleration_loan_closer_page.js')
const AccelerationLoanArticlesCarousel = require('./acceleration_loan_articles_carousel_page.js')
class AccelerationLoan extends BasePage {
    get pagePath() { return '/acceleration-loan' }
    get pageInfo() {
        return {
            title: 'Acceleration Loan' + this.titleSuffix
        }
    }

    constructor() {
        super()
        this.heroV2 = new AccelerationLoanHeroV2()
        this.trustMarkers = new AccelerationLoanTrustmarkers()
        this.valueProps = new AccelerationLoanValueProps()
        this.productDetails = new AccelerationLoanProductDetails()
        this.videoSection = new AccelerationLoanVideoSection()
        this.trustpilot = new AccelerationLoanTrustpilot()
        this.faq = new AccelerationLoanFaq()
        this.articlesCarousel = new AccelerationLoanArticlesCarousel()
        this.closer = new AccelerationLoanCloser()
    }

    async validateStaticContent() {
        const sections = [
            this.heroV2,
            this.trustMarkers,
            this.valueProps,
            this.productDetails,
            this.videoSection,
            this.trustpilot,
            this.faq,
            this.articlesCarousel,
            this.closer,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCTA() {
        const sections = [
            this.productDetails,
            this.articlesCarousel,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }
}

module.exports = AccelerationLoan