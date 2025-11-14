/**
 * @author drodriguezFDR
 * @date 07-01-2024
*/
const AchieveMXPBasePage = require('../acx_mxp_base_page.js')

class AcxMxpOnboardingBasePage extends AchieveMXPBasePage {

    get pagePath() { return `${super.pagePath}/onboarding` }

}

module.exports = AcxMxpOnboardingBasePage