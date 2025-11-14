/**
 * @author drodriguezFDR
 * @date 05-24-2023
*/

class DashboardSurveyPage {

    get pageUrl() { return 'https://survey.alchemer.com/s3/' }
    get question1Answer1() { return $('div.sg-question-set fieldset:nth-of-type(1) .sg-question-options li:nth-child(1) > input') }
    get question2Answer1() { return $('div.sg-question-set fieldset:nth-of-type(2) .sg-question-options li:nth-child(1) > input') }
    get submitForm() { return $('div > #sg_SubmitButton') }
    get noMoreAnswer() { return $('[class*=sg-disqualify]') }

    async isDisplayed() {
        await this.noMoreAnswer.waitForDisplayed()
    }

    async completeSurveyForm() {
        await this.isDisplayed()
        await this.question1Answer1.jsClick()
        await this.question2Answer1.jsClick()
        await this.submitForm.click()
        //No return seeing that we have already an instance
    }

}
module.exports = DashboardSurveyPage