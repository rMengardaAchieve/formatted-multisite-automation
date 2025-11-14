/**
 * Created by drodriguezFDR
 * Date 01-16-2023
 */

const SimulatorPage = require('@ffn/automation-core/pages/simulator/simulator_page.js')

class SimulatorBasePage extends SimulatorPage {

    get user() { return 'QVpJUrY834v4XGeh' }
    get pass() { return 'PuVj2p6wbMPZZpwR' }
    get simulatorPhones() {
        return ['+12562897273', '+12562429115', '+12562697991', '+12562897123',
            '+16196776319', '+12562083723', '+18442925026', '+19896903119', '+12565008726', '+12562429370']
    }
    get url() { return `https://${this.user}:${this.pass}@interaction-simulator.stg.ffngcp.com` }

    constructor() {
        super(browser, true)
    }

    async isDisplayed() {
        await browser.waitUntil(async () => {
            return (await browser.getWindowHandles()).length > 1
        })
    }

    async navigate() {
        await browser.newWindow(this.url)
    }

    async getAchieveCode(phone){
        await browser.switchToWindow((await browser.getWindowHandles())[1])
        return (await this.getTextMessage(phone)).match(/(?:is )([0-9]+)/)[1]
    }

    async getRandomPhone() {
        let phone = this.simulatorPhones[Math.floor(Math.random() * this.simulatorPhones.length)]
        return {
            phoneNumber: phone.replace('+1',''),
            phoneWithCountryCode: phone
        }
    }
}

module.exports = SimulatorBasePage