/**
 * @author drodriguezFDR
 * @date 01-13-2023
*/

const SignIn = require('../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const Simulator = require('../../../../utils/simulator.js')
const { globalPass1, users: { mfaLoginSms } } = require('../../../../data/acx_auth/login_data.js').getUsers()

/*
Note: We cannot modify Auth0 behavior, so sometimes MFA SMS verification will be required and sometimes not.
This test will handle both scenarios just to throw any warning if behavior is broken. But SMS login must be 
tested manually before each release as MFA-Phone-Call. 
*/
describe('Sign In - MFA Login using SMS', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/3804323
        this.currentTest.testId = 3804323
        this.tags = ['Achieve', 'auth0', 'cross-auth0', 'auth0mfa', 'pending_acx_auth_dev', 'acx_auth_stg', 'auth_sanity_stg']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('Happy path - MFA login using SMS', async () => {
        const signInPage = new SignIn()
        await signInPage.navigate()

        const simulator = new Simulator() //Simulator constructor cannot be async, so opening on early test step
        await simulator.isDisplayed()
        await signInPage.goToBrowserTab(0)

        //Doing Login
        const passwordPage = await signInPage.doSignInWithPassword(mfaLoginSms.email)
        const nextStepPage = await passwordPage.doSignInAndGoToMultipleScenarioStep(globalPass1)

        //Verifying if user has mfa step
        if ((await browser.getUrl()).includes('mfa')) {
            //User needs to Verify SMS
            let smsCode = await simulator.getAchieveCode(mfaLoginSms.phone)
            //Going to Achieve Auth
            await signInPage.goToBrowserTab(0)
            const productsPage = await nextStepPage.enterSmsCodeAndContinue(smsCode)
            await productsPage.isDisplayed()
        } else {
            //User has been redirected to Dashboard page
            await nextStepPage.isDisplayed()
        }
    })
})