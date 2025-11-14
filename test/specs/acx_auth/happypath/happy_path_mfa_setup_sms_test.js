/**
 * @author drodriguezFDR
 * @date 01-09-2024
*/

const SignIn = require('../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const mailosaurService = require('@ffn/automation-core/utils/mailosaur/email_handler.js')
const authenticationApi = require('../../../../utils/apis/hub/authentication_api.js')
const { globalPass1 } = require('../../../../data/acx_auth/login_data.js').getUsers()
const { aplMetadata } = require('../../../../data/acx_dashboard/achieve/dashboard_data.js').getLoansMetadata()
const Simulator = require('../../../../utils/simulator.js')

describe('MFA Setup using SMS', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/8468925
        this.currentTest.testId = 8468925
        this.tags = ['Achieve', 'auth0', 'cross-auth0', 'auth0mfa', 'acx_auth_dev', 'acx_auth_stg', 'auth_sanity_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('APL Customer user is forced to setup his MFA (SMS case)', async () => {
        let newUser = mailosaurService.generateTeamEmail('acx_automation')
        logger.log('User email: ' + newUser)
        await authenticationApi.createAuthenticationUserWithPassword({ email: newUser, firstName: 'Mark', lastName: 'Mayerberger', password: globalPass1, metadata: aplMetadata })
        await authenticationApi.forceUserToSetupPassword(newUser)

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Opening Simulator page
        const simulator = new Simulator()
        await simulator.isDisplayed()
        let phoneNumber = await simulator.getRandomPhone()
        //Switching to Auth-Web
        await signInPage.goToBrowserTab(0)

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(newUser)
        const secureAccountPage = await passwordPage.doSignInAndGoToSecureStep(globalPass1)

        //Country Select
        await secureAccountPage.isDisplayed()
        const countryChangePage = await secureAccountPage.goToChangeCountryCode()
        await countryChangePage.selectUsCountry()
        await secureAccountPage.isDisplayed()

        //Entering phone number
        const mfaVerifyIdentityPage = await secureAccountPage.enterPhoneNumberAndContinue(phoneNumber.phoneNumber)
        await mfaVerifyIdentityPage.isDisplayed()

        //Getting SMS code from Simualtor
        await signInPage.goToBrowserTab(0)
        let smsCode = await simulator.getAchieveCode(phoneNumber.phoneNumber)

        //Going to Auth-Web and enter SMS code
        await signInPage.goToBrowserTab(0)
        const productsPage = await mfaVerifyIdentityPage.enterSmsCodeAndContinue(smsCode)
        await productsPage.isDisplayed()

        //Cards visibility
        await productsPage.verifyAplMemberCardIsVisible()
        await productsPage.verifyAhlMemberCardIsNotVisible()

    })
})