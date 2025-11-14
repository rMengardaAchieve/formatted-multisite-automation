/**
 * @author drodriguezFDR
 * @date 07-21-2022
*/
const BasePage = require('../dotcom_base_page.js')
const AchieveVideo = require('./achieve_video_page.js')
const EmployeesAchieve = require('./employees_achieve_page.js')
const MeetAchieve = require('./meet_achieve_page.js')
const MillionsBillions = require('./millions_billions_page.js')
const UserProblem = require('./user_problem_page.js')

class HomePage extends BasePage {

    constructor() {
        super()
        this.achieveVideoSection = new AchieveVideo()
        this.employeesSection = new EmployeesAchieve()
        this.meetAchieveSection = new MeetAchieve()
        this.millionsBillionsSection = new MillionsBillions()
        this.userProblemSection = new UserProblem()
    }

    get pagePath() { return '/about' }
    get pageInfo() {
        return {
            title: 'About Us' + this.titleSuffix
        }
    }

    //Methods
    async isDisplayed() {
        await this.userProblemSection.isDisplayed()
    }

    async validateStaticContent() {
        const sections = [
            this.achieveVideoSection,
            this.employeesSection,
            this.meetAchieveSection,
            this.userProblemSection,
            this.millionsBillionsSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateContent()
        }
    }

    async validateCssStyle() {
        const sections = [
            this.userProblemSection,
            this.millionsBillionsSection
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateSectionStyle()
        }
    }

    async validatePageCTA() {
        const sections = [
            this.headerComponent
        ]

        for (const section of sections) {
            this.logger.log(`${this.getCurrentFunctionName()} | Validating ${section.constructor.name} | ${section.componentName}`)
            await section.validateCTA()
        }
    }

}

module.exports = HomePage