/**
 * @author drodriguezFDR
 * @date 05-24-2023
*/

const AchieveBasePage = require('../../../achieve_base_page.js')
const DashboardSurveyPage = require('../../../external_sites/alchemer_survey/dashboard_survey_page.js')

class SurveySectionPage extends AchieveBasePage {

    get surveyTitle() { return $('[class*=SurveyCard_card-title]') }
    get surveyText() { return $('[class*=SurveyCard_card-copy]') } //Required data-testid
    get surveyClose() { return $('[class*=SurveyCard_x-button]') }
    get shareFeedbackBtn() { return $('[class*=SurveyCard_card-link]') }

    get surveyModalContent() {
        return {
            title: 'Share your feedback with us',
            text: 'Help us improve our member dashboard in less than a minute.',
            shareFeedback: 'Share feedback'
        }
    }
    get surveyCompletedParam() { return '?surveycomplete=true' }

    //Methods
    async isDisplayed() {
        await this.surveyTitle.waitForExist()
        await this.surveyTitle.waitForDisplayed()
        await this.shareFeedbackBtn.waitForDisplayed()
    }

    async isNotDisplayed() {
        await this.surveyTitle.waitForDisplayed({ reverse: true })
    }

    async verifySurveyContent() {
        await this.isDisplayed()
        await this.surveyTitle.validateText(this.surveyModalContent.title)
        await this.surveyText.validateText(this.surveyModalContent.text)
        await this.shareFeedbackBtn.validateText(this.surveyModalContent.shareFeedback)
    }

    async verifySurveyCloseAndRefresh() {
        this.logger.log('Closing survey modal')
        await this.surveyClose.click()
        await this.isNotDisplayed()
        this.logger.log('Refreshing page to see survey modal')
        await browser.refresh()
        await this.isDisplayed()
    }

    async goToSurvey() {
        await this.shareFeedbackBtn.click()
        return new DashboardSurveyPage
    }

    async verifySurveyWasSubmitted() {
        await browser.waitUntil(async () => {
            return (await browser.getUrl()).includes(this.surveyCompletedParam)
        })
        await this.isNotDisplayed()
        //Waiting for Survey submitted cookie
        await browser.waitUntil(async () => {
            return (await browser.getCookies(['surveyComplete'])).length > 0
        })

        //Submitted cookie should be true
        await browser.addStep('Verifying survey cookie is true', (await browser.getCookies(['surveyComplete']))[0].value == 'true')
    }

    async verifySurveyDoesNotExist(isPauseRequired = false) {
        if (isPauseRequired) {
            this.logger.log('Waiting to get fully DOM loaded for survey validation')
            await browser.pause(6000) //Survey takes around 5 seconds to be added on DOM. If user shouldn't see the Survey
            //will never see the survey added on DOM
        }
        await this.surveyTitle.waitForExist({ reverse: true })
    }

}

module.exports = SurveySectionPage