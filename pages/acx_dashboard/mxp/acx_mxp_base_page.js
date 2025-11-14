/**
 * @author drodriguezFDR
 * @date 03-25-2024
*/
const { isUrlEndingWithPagePath, getBrandConfig } = require('../../../utils/utils.js')
const AchieveDashboardBasePage = require('../acx_dashboard_base_page.js')
const keys = require('@ffn/automation-core/utils/wdio/keys.js')
const MXPError500Modal = require('./components/mxp_error_500_modal_page.js')
class AcxMxpBasePage extends AchieveDashboardBasePage {

    //get pagePath() { return `${super.pagePath}` }
    get mxpCookies() {
        return {
            tradeline_accordion: `${getBrandConfig()}_accordion_type`
        }
    }
    getStateElement(state) { return $(`li[data-value=${state}]`) }

    constructor(email) {
        super(email)
        this.error500Modal = new MXPError500Modal()
    }

    //METHODS
    get getMxpDashboardUrl() { return this.baseUrlWithoutSlash + this.pagePath }
    get mxpOnboardingTitle() { return 'Dashboard Onboarding' }

    async checkIfButtonIsDisabled(continueButtonElement) {
        return (await continueButtonElement.getAttribute('class')).includes('Mui-disabled') && !(await continueButtonElement.isClickable())
    }

    async isDisplayed() {
        await browser.waitForPageToLoad()
        await browser.waitUntil(async () => { return isUrlEndingWithPagePath(await browser.getUrl(), this.pagePath) }, { timeout: 60000, timeoutMsg: `Expected user to be on ${this.pagePath}` })
        await browser.addStep(`Verify user is on ${this.pagePath} and the page is displayed`, await this.isDisplayed())
    }

    /**
     * 
     * @param {*} amount 
     * @param {*} sliderElement as default slider. We can override the element if site has multiple sliders
     * @param {*} sliderAmountValue as default slider. We can override the element if site has multiple sliders
     */
    async setGenericSliderAmount(amount, sliderElement, sliderAmountValue) {
        this.logger.log('setSliderAmount | Setting slider amount: ' + amount)
        await sliderElement.click()
        let estSliderValue = ((await sliderAmountValue.getText()).match(/\d+/g)).join('')
        this.logger.log(`setGenericSliderAmount | Slider current value: ${estSliderValue}`)
        //Setting key to press
        let arrow = keys.Value.ArrowRight
        if (amount < estSliderValue) {
            arrow = keys.Value.ArrowLeft
        }

        this.logger.log('setSliderAmount | Setting slider amount of ' + amount)
        while (estSliderValue < amount) {
            await browser.keys(arrow)
            estSliderValue = (await sliderAmountValue.getText()).match(/\d+/g).join('')
            this.logger.log(estSliderValue)
        }
    }

    async updateField(editElem, elem, value) {
        if (editElem != null) { await editElem.click() }
        await elem.waitForDisplayed()
        await elem.clearFieldValue()
        await elem.setValue(value)
    }

    async selectState(elem, expectedState) {
        await elem.click()
        await this.getStateElement(expectedState)
        await this.getStateElement(expectedState).click()
    }

}

module.exports = AcxMxpBasePage