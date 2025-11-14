/**
 * @author mhuang
 * @date 10-13-2022
 */

const AchieveBasePage = require('../../achieve_base_page.js')
const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')

class RobotsTxtPage extends AchieveBasePage {
    get pagePath() {
        return '/robots.txt'
    }
    get robotText() {
        return $('pre')
    }
    get text() {
        return {
            prd: 'User-Agent: *\nAllow: /signin/$\nAllow: /signin$\nDisallow: /signin/*\nDisallow: /signin*\nDisallow: /dashboard/\nDisallow: /dashboard/*\nDisallow: /debt-checkup\nDisallow: /home-equity-loan-mp\nDisallow: /pxp/\nDisallow: /pxp/*\nDisallow: /_views/policy\nDisallow: /ep-horizon\nDisallow: /ep-horizon/*\nDisallow: /changes-to-program.pdf\n\nSitemap: https://www.achieve.com/sitemap.xml',

            stg: 'User-Agent: *\nDisallow: /',

            dev: 'User-Agent: *\nDisallow: /',
        }
    }

    async validateContent() {
        await browser.addStep(
            'Validating robots.txt text content ',
            (await this.robotText.getText()) === (this.text[environmentUtil.getEnvironment()])
        )
    }
}

module.exports = RobotsTxtPage
