/**
 * @author drodriguezFDR
 * @date 02-15-2024
*/

const AchieveBasePage = require('../../../achieve_base_page')

class MpBasePage extends AchieveBasePage {

    get mpRoute() { return 'get-started' }

}

module.exports = MpBasePage