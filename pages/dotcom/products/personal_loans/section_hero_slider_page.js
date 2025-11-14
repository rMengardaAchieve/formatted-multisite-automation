/**
* @author drodriguezFDR
* @date 07-18-2022
*/

const SharedProductHeroSlider = require('../../shared_components/shared_product_hero_page')

class ProductHeroSlider extends SharedProductHeroSlider {

    get breadCrumbText() { return 'Personal Loans' }
    get heroTitleText() { return 'A smart solution built for you' }
    get sliderSubtitleText() { return 'Find the right loan in a fast, simple, and stress-free way.' }

    //Hero Container text
    get sliderTitleText() { return 'How much do you want to borrow?' }
    // eslint-disable-next-line quotes
    get sliderStatTitleText() { return `We've got the process down:` }
    get heroHref() { return '/get-started?brand=achieve&section=achieve_pl&loan_amount=${amount}' }

    get sliderConfig() {
        return {
            min: 1000,
            max: 100000,
            step: 1000,
            maxPlus: true
        }
    }

    get statsContent() {
        return [
            {
                title: '$7.5 billion+',
                text: 'Loans to members'
            },
            {
                title: '450K+',
                text: 'Members we\'ve served'
            },
            {
                title: '4.8/5 stars',
                text: 'Trustpilot rating'
            }
        ]
    }

    //Unique Section Methods
}

module.exports = ProductHeroSlider