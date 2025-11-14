/**
 * @author mhuang
 * @date 11-27-2023
*/

const BasePage = require('../dotcom_base_page.js')
const HomeV2HeroV2 = require('./home_v2_hero_page.js')
const HomeV2TrustMarkers = require('./home_v2_trustmarkers_page.js')
const HomeV2ValueProps1 = require('./home_v2_value_props1_page.js')
const HomeV2ProductDetails = require('./home_v2_product_details_page.js')
const HomeV2SkinnyForm = require('./home_v2_skinny_form_page.js')
const HomeV2TestimonialsCarouselV2 = require('./home_v2_testimonials_carousel_v2_page.js')
const HomeV2ValueProps2 = require('./home_v2_value_props2_page.js')
const HomeV2Trustpilot = require('./home_v2_trustpilot_page.js')
const HomeV2ArticlesCarousel = require('./home_v2_articles_carousel_page.js')
const HomeV2Closer = require('./home_v2_closer_page.js')

class HomePageV2 extends BasePage {
    get pagePath() { return '/' }
    get pageInfo() {
        return {
            title: 'Achieve: Personal finance products for your financial future'
        }
    }

    constructor() {
        super()
        this.heroV2 = new HomeV2HeroV2()
        this.trustmarkers = new HomeV2TrustMarkers()
        this.valueProps1 = new HomeV2ValueProps1()
        this.productDetails = new HomeV2ProductDetails()
        this.skinnyForm = new HomeV2SkinnyForm()
        this.testimonialsCarouselV2 = new HomeV2TestimonialsCarouselV2()
        this.valueProps2 = new HomeV2ValueProps2()
        this.trustpilot = new HomeV2Trustpilot()
        this.articlesCarousel = new HomeV2ArticlesCarousel()
        this.closer = new HomeV2Closer()
    }

    /**
     * This method will check if homepage v2 was loaded as expected
     */
    async isDisplayed() {
        await browser.waitForPageToLoad()
        await browser.waitForUrl(this.baseUrl)
        await this.valueProps1.isComponentDisplayed
    }

    async validateStaticContent() {
        const sections = [
            this.heroV2,
            this.trustmarkers,
            this.valueProps1,
            this.productDetails,
            this.skinnyForm,
            this.testimonialsCarouselV2,
            this.valueProps2,
            this.trustpilot,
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
            this.headerComponent,
            this.heroV2,
            this.valueProps1,
            this.productDetails,
            this.skinnyForm,
            this.testimonialsCarouselV2,
            this.valueProps2,
            this.articlesCarousel,
            this.closer,
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await this.isDisplayed()
            await section.validateCTA()
        }
    }
}

module.exports = HomePageV2