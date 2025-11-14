/**
 * @author mhuang
 * @date 03-11-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mxpDataGenerator = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const { getVerificationCodeFromSMS } = require('../../../../../../utils/apis/hub/sms_api.js')

describe('MXP Verify Profile - Resend Code Before Expiration', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/9679784
        this.currentTest.testId = 9679784
        this.tags = ['Achieve', 'MXP', 'mxp_onboarding']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Verify Profile - Resend Code Before Expiration Validation', async () => {
        //Generating data
        const userData = mxpDataGenerator.generateNewUserDataWithFullname()
        const mxpCreateProfilePage = await mxpDataGenerator.createMXPSignUpFromEmailOnlySignup(userData)
        await mxpCreateProfilePage.isDisplayed()

        const mxpVerifyProfilePage = await mxpCreateProfilePage.fillCreateProfileFormAndContinue(userData.phoneNumber, userData.dob)
        await mxpVerifyProfilePage.isDisplayed()

        await mxpVerifyProfilePage.resendAndValidateCodeBeforeExpiration(await getVerificationCodeFromSMS(userData.phoneNumber), userData.phoneNumber)
    })
})