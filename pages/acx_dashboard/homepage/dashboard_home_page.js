/**
 * @author drodriguezFDR
 * @date 12-28-2022
*/
const DashboardBasePage = require('../acx_dashboard_base_page.js')

class DashboardHomePage extends DashboardBasePage {

    get pagePath() { return `${super.pagePath}/` }

    constructor(email) {
        super(email)
        this.email = email
    }

    //Methods
    //TO DO: Add redirection assertions from /dashboard to the respective page (offers, products)
}

module.exports = DashboardHomePage