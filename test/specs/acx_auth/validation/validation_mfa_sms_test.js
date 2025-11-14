/**
 * @author drodriguezFDR
 * @date 01-13-2023
*/

const SignIn = require('../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const Simulator = require('../../../../utils/simulator.js')
const { globalPass1, users: { mfaSecureStepUser } } = require('../../../../data/acx_auth/login_data.js').getUsers()

describe('Sign In - MFA SMS Validation', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/5996593
        this.currentTest.testId = 5996593
        this.tags = ['Achieve', 'signIn', 'auth_validation', 'pending_acx_auth_dev', 'acx_auth_stg', 'auth_sanity_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MFA - Verify SMS validation', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        //Getting Random Phone number
        const simulator = new Simulator()
        await simulator.isDisplayed()
        await signInPage.goToBrowserTab(0)
        let phoneNumber = await simulator.getRandomPhone()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(mfaSecureStepUser)
        const secureAccountPage = await passwordPage.doSignInAndGoToSecureStep(globalPass1)
        const countryCodePage = await secureAccountPage.goToChangeCountryCode()
        await countryCodePage.selectUsCountry()
        const mfaVerifyIdentityPage = await secureAccountPage.enterPhoneNumberAndContinue(phoneNumber.phoneNumber)
        await mfaVerifyIdentityPage.isDisplayed()

        //Going to Achieve Auth
        await mfaVerifyIdentityPage.enterSmsCodeAndContinue('11111')
        await mfaVerifyIdentityPage.validateErrorMessage()

    })
})