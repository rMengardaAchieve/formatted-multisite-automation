/**
 * @author drodriguezFDR
 * @date 07-22-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mxpDataGenerator = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_data_generator.js')
const mxpMockGenerator = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_mock_generator.js')
const spinwheelProfileData = require('../../../../../../data/acx_dashboard/achieve/mxp/mxp_mocked_users.js').getSpinwheelKBAProfile()
const authenticationApi = require('../../../../../../utils/apis/hub/authentication_api.js')
const { peterHarris } = require('../../../../../../data/acx_auth/leads_data.js').getLeads()

describe('MXP - Happy Path', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/11495076
        this.currentTest.testId = 11495076
        this.tags = ['Achieve', 'MXP', 'kba', 'spinwheel']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }
    })

    it('MXP Onboarding - User is able to finish onboarding process using KBA flow', async () => {

        //Creating userData and doing sign up
        const userData = mxpDataGenerator.generateNewUserDataWithFullname()
        const mxpCreateProfilePage = await mxpDataGenerator.createMXPSignUpFromEmailOnlySignup(userData)
        await mxpCreateProfilePage.isDisplayed()

        //Retrieving user auth data and updating profile information
        logger.log('UserData: ' + JSON.stringify(userData))
        let authUserData = await authenticationApi.getAuthenticationUserData(userData.email)
        await mxpMockGenerator.setUserDataToProfileService(authUserData.user.primary_profile_id, userData)

        //Log information
        logger.log('UserData: ' + JSON.stringify(userData))
        logger.log('authUserData: ' + JSON.stringify(authUserData))

        //Creating mock
        const mockData = await mxpMockGenerator.createMockUserForKBA(userData, authUserData.user.id, authUserData.user.primary_profile_id)

        //Continue with flow
        const additionalInfoPage = await mxpCreateProfilePage.fillCreateProfileFormAndContinueToAdditionalInfo(userData.phoneNumber, userData.dob)
        await additionalInfoPage.isDisplayed()

        logger.log(`Email: ${userData.email}. Phone: ${userData.phoneNumber}. DOB: ${userData.dob}. MockID: ${mockData.id}`)

        //Deleting mock(already used)
        await mxpMockGenerator.deleteMock(mockData.id)

        //Continue with flow
        const kbaVerifyPage = await additionalInfoPage.fillFormAndContinueToKBAVerify(spinwheelProfileData.personalInfo)
        await kbaVerifyPage.isDisplayed()
        const mxpConfirmProfilePage = await kbaVerifyPage.fillFormUsingTextAswersAndGoToConfirmProfile(spinwheelProfileData.kba)
        await mxpConfirmProfilePage.isDisplayed()
        const mxpOverviewPage = await mxpConfirmProfilePage.fillFormAndContinue(peterHarris)

        await mxpOverviewPage.isDisplayed()

    })
})