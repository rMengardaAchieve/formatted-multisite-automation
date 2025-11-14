/**
 * @author mhuang
 * @date 02-13-2023
 */

const allureReporter = require('@wdio/allure-reporter').default

const AboutUsPage = require('../../../../pages/dotcom/about_us/about_us_page.js')
const MemberStoriesPage = require('../../../../pages/dotcom/member_stories/member_stories_page.js')
const EmployeeStoriesPage = require('../../../../pages/dotcom/employee_stories/employee_stories_page.js')
const ContactUsPage = require('../../../../pages/dotcom/contact_us/contact_us_page.js')
const PartnersPage = require('../../../../pages/dotcom/partners/partners_page.js')
const PressPage = require('../../../../pages/dotcom/press/press_room/press_room_page.js')
const argv = require('yargs').argv

describe(`${argv.env + ' ' + argv.browser} ACX - About Pages`, function () {

    beforeEach(async function () {
        // Test case: https://ffn.testrail.io/index.php?/cases/view/2435688
        this.currentTest.testId = 2435688
        this.tags = ['Achieve', 'visual']
        allureReporter.addDescription('Achieve-Visual Validation')
    })

    it('Achieve - Visual Test - About pages', async () => {
        const pages = [
            new AboutUsPage(),
            new MemberStoriesPage(),
            new EmployeeStoriesPage(),
            new PartnersPage(),
            new PressPage(),
            new ContactUsPage(),
        ]

        for (const page of pages) {
            await page.navigate()
            await page.scrollThroughPageToGetElementsLoaded()
            await browser.takeSnapshot('/' + (await browser.getUrl()).split('/').pop())
        }
        await browser.validateSnapshots()
    })
})
