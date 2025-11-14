/**
* @author drodriguezFDR
* @date 06-24-2022
*/

const contentful = require('../../../utils/contentful.js')
const SharedMillionsBillions = require('../shared_components/shared_millions_billions_page.js')

class HPMillionsBillions extends SharedMillionsBillions {

    //Text and Labels
    async getTitleContent() { return await contentful.getEntryText('1Fft4GjIsUlzy3fnNOX6Gm') }

    async getSectionContent() {
        return [
            {
                title: await contentful.getEntryText('7tVbgdnXZ4VwzGiFH8Qai7'),
                text: await contentful.getEntryText('1Wx41ZUitUeVVNoycatBK2'),
                elemTitle: this.debtResolvedBigText,
                elemText: this.debtResolvedText
            },
            {
                title: await contentful.getEntryText('5ba0cJDGYuMV66c232L22W'),
                text: await contentful.getEntryText('3RYJ7JI3OeArfATjgntWtE'),
                elemTitle: this.issuedLoansBigText,
                elemText: this.issuedLoansText
            },
            {
                title: await contentful.getEntryText('WSRUOUOKA9ECQs9yd57gM'),
                text: await contentful.getEntryText('3zyi1xlvw3oxJmcn05b0bF'),
                elemTitle: this.helpedPeopleBigText,
                elemText: this.helpedPeopleText
            }
        ]
    }

}

module.exports = HPMillionsBillions