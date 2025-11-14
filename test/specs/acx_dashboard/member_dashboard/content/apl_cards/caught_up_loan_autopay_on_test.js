/**
 * @author drodriguezFDR
 * @date 05-23-2023
*/

const SignIn = require('../../../../../../pages/acx_auth/main/sign_in/sign_in_page.js')
const logger = require('@ffn/automation-core/utils/wdio/logger')
const { caughtUpAutoPayOn } = require('../../../../../../data/acx_dashboard/achieve/loans_data.js').aplLoansData
const loanDataUtils = require('../../../../../../utils/loan_data_utils.js')

//LS-PAYOPS
const auth0API = require('@ffn/ls-payops-automation/data/nls/api_autho.js')
const borrowerCdData = require('@ffn/ls-payops-automation/data/customer_dashboard/borrower_cd_data.js')
const xmlStringifier = require('@ffn/ls-payops-automation/data/nls/xml_stringifier')
let user, userData

describe('Dashboard - APL Card content', function () {
    this.retries(1)

    beforeEach(async function () {
        // https://ffn.testrail.io/index.php?/cases/view/4779258
        this.currentTest.testId = 4779258
        this.tags = ['Achieve', 'dashboard_content', 'apl', 'member', 'new_apl_card']

        if (this.currentTest._currentRetry != 0) {
            logger.log(`Retrying ${this.test.title}`)
            await browser.reloadSession()
        }

        //Loan creation
        user = await auth0API.createAuth0User()
        const currentAutopayNotBilled = './data/nls/xml/current_autopay_notbilled.xml'
        userData = await borrowerCdData.updatedLoanUserData(currentAutopayNotBilled, user)

        //Preparing loan information
        userData = await loanDataUtils.getAplLoanData(userData, xmlStringifier.getUpdatedXML(currentAutopayNotBilled, userData.cifno).xmlcontent)
        userData = { ...userData, ...caughtUpAutoPayOn }
    })

    it('Caught up loan with autopay on - card content validation', async () => {

        const signInPage = new SignIn()
        await signInPage.navigate()

        //Verifying login
        const passwordPage = await signInPage.doSignInWithPassword(userData.email)
        const productsPage = await passwordPage.doSignInAndGoToProducts(userData.password)
        await productsPage.isDisplayed()

        //Getting information from NextJS and updating the userData object
        let loanInfo = await productsPage.getLoansInformation()
        userData = loanDataUtils.updateUserDataFromSingleGraphqlInfo(userData, loanInfo.graphql[0])

        await productsPage.verifyAplMemberCardContent(userData)

    })
})