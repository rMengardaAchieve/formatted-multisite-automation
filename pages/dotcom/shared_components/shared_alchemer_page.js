/**
 * @author drodriguezFDR
 * @date 11-15-2022
*/

class AlchemerPage {

    get componentName() { return 'AlchemerPage' }
    getFeedbackContainer() { return 'div[aria-label="request to take survey"]' }
    get feedbackContainer() { return $(`${this.getFeedbackContainer()}`) }
    get closeFeedback() { return $(`${this.getFeedbackContainer()} a[aria-label="close"]`) }

    //Methods
    async closeIfVisible() {
        if (await (await this.feedbackContainer).isDisplayed()) {
            await (await this.closeFeedback).click()
            await (await this.closeFeedback).waitForDisplayed({ reverse: true })
        }
    }
}

module.exports = AlchemerPage