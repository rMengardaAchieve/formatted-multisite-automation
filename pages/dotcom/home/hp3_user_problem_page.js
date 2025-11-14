/* eslint-disable quotes */
/**
* @author drodriguezFDR
* @date 06-24-2022
*/

const SharedUserProblem = require('../shared_components/shared_user_problem_page.js')

class HPUserProblem extends SharedUserProblem {
    get userProblemTextContentfulId() { return '4KgjsqnH9Njg6YhYhky4tB' }
    get userProblemSubtitleContentfulId() { return '3O6r3QMpZV0mud1mTTfNvZ' }

    //Unique Section Methods
    async validateContent() {
        let userProblemText = await this.getUserProblemText()
        await this.title.waitForDisplayed()
        await this.title.validateText(userProblemText[0])
        if (await (await this.titleNewLine).isExisting()) await this.titleNewLine.validateText(userProblemText[1])
        if(this.hasSubtitle) await this.text.validateText(await this.getUserProblemSubtitle())
    }
}

module.exports = HPUserProblem