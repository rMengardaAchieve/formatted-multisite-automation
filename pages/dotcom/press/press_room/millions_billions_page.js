/**
 * @author drodriguezFDR
 * @date 07-21-2022
*/

const contentful = require('../../../../utils/contentful.js')
const SharedMillionsBillions = require('../../shared_components/shared_millions_billions_page.js')

class MillionsBillions extends SharedMillionsBillions {

    //Text and Labels
    async getTitleContent() { return await contentful.getEntryText('56mdkH5HGeKzYcbmDd70rI') }

    async getSectionContent() {
        return [
            {
                title: await contentful.getEntryText('q4jNGIkoBnQHW5txNqKoc'),
                text: await contentful.getEntryText('7j1fXtvBEhE0vGjpgTw8Uy'),
                elemTitle: this.debtResolvedBigText,
                elemText: this.debtResolvedText
            },
            {
                title: await contentful.getEntryText('2tIluk4Va3vG34xZKPXQPD'),
                text: await contentful.getEntryText('7iBh06BZXT1wvXeR1DessO'),
                elemTitle: this.issuedLoansBigText,
                elemText: this.issuedLoansText
            },
            {
                title: await contentful.getEntryText('3crbe6QKKG5YmVbfB4zWIh'),
                text: await contentful.getEntryText('6AHauPfsdm4cW5HX6dIrck'),
                elemTitle: this.helpedPeopleBigText,
                elemText: this.helpedPeopleText
            }
        ]
    }

    //Unique Section Methods

}

module.exports = MillionsBillions