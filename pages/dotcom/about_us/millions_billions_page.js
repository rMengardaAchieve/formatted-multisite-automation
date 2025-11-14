/**
 * @author drodriguezFDR
 * @date 07-21-2022
*/

const SharedMillionsBillions = require('../shared_components/shared_millions_billions_page.js')
const contentful = require('../../../utils/contentful.js')

class MillionsBillions extends SharedMillionsBillions {

    //Text and Labels
    async getTitleText() { return await contentful.getEntryText('2dVK2i0B1cUMT4cUXszrzM') }
    async getSubtitleText() { return await contentful.getEntryText('60jjLUG5FQLh5oDsfpIuI2') }

    async getSectionContent() {
        return [
            {
                title: await contentful.getEntryText('dPctCWHj88cygF2YIkWaR'),
                text: await contentful.getEntryText('2bO4qLU4iVZwnRQercBOW8'),
                elemTitle: this.debtResolvedBigText,
                elemText: this.debtResolvedText
            },
            {
                title: await contentful.getEntryText('7uR1PVXqHaX1jBgNEEWiRe'),
                text: await contentful.getEntryText('16tBJA4kuuMvh5X38c0ILO'),
                elemTitle: this.issuedLoansBigText,
                elemText: this.issuedLoansText
            },
            {
                title: await contentful.getEntryText('2QOQltphLIPjiU6lR4Rjxj'),
                text: await contentful.getEntryText('1Mc7E86mCsChuYox4gBNJ2'),
                elemTitle: this.helpedPeopleBigText,
                elemText: this.helpedPeopleText
            }
        ]
    }

    //Unique Section Methods
    async validateTitle() {
        await this.title.validateText(((await this.getTitleText())[0]).toString().trim())
        await this.subtitle.validateText((await this.getSubtitleText()).toString().trim())
    }
}

module.exports = MillionsBillions