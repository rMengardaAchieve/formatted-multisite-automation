/**
* @author mhuang
* @date 12-16-2024
*/

const SharedProductHero = require('../../../shared_components/shared_product_hero_page')

class HomeEquityMpHeroSlider extends SharedProductHero {

    get breadCrumbText() { return 'Home Equity Loans' }
    get heroTitleText() { return 'Homeowners, get help with your high-interest debt' }
    get sliderSubtitleText() { return 'Use the equity in your home to consolidate debt, lower your monthly payments, and reduce your stress.' }

    //Hero Container text
    get sliderTitleText() { return 'How much do you want to borrow?' }
    get sliderStatTitleText() { return 'What you get with home equity loans through Achieve:' }
    get heroHref() { return '/get-started?brand=achieve&section=achieve_hl&loan_amount=${amount}' }

    get sliderConfig() {
        return {
            min: 15000,
            max: 150000,
            step: 1000,
            maxPlus: false
        }
    }

    get statsContent() {
        return [
            {
                title: '2 minutes',
                text: 'To see if you qualify'
            },
            {
                title: '$10,000',
                text: 'Average saved/year'
            },
        ]
    }

    //Unique Section Methods
}

module.exports = HomeEquityMpHeroSlider