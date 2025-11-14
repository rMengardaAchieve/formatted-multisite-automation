/**
 * @author drodriguezFDR
 * @date 08-28-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const mockServiceApi = require('../../../../utils/apis/hub/mock_service_api')
const profileApi = require('../../../../utils/apis/hub/profile-api')
let mockProfileBody = {}
let mockInputBody = {}
let mockOutputBody = {}

module.exports = {

    //SETTERS
    async setUserDataToProfileService(profileId, userDataObj) {
        let body = {
            'dob': userDataObj.dob,
            'first_name': userDataObj.firstname,
            'last_name': userDataObj.lastname
        }
        await profileApi.updateProfileId(profileId, body)
    },

    setProfile(firstname = '', lastname = '', dob = '') {
        if (firstname != '' || firstname != '' || firstname != '') {
            mockProfileBody = {
                'dob': dob,
                'first_name': lastname,
                'last_name': lastname
            }
        }
    },

    setInputBody(requestBody) {
        mockInputBody = { request: requestBody, profile: mockProfileBody }
    },

    setOutputBody(responseJson, httpStatus) {
        mockOutputBody = { response: responseJson, http_status: httpStatus }
    },

    //GETTERS
    //GETTER - Create Profile Body
    getCreateProfileBody(dob, phoneNumber, userId = null, profileId = null) {
        return {
            input: {
                'dob': dob,
                'phone_number': phoneNumber
            },
            output: {
                errors: {
                    error400Kba: {
                        'response': {
                            'message': 'spinwheel: The provided number is not supported. Please utilize the KBA flow to connect.',
                            'user_id': userId, // valid UUID
                            'profile_id': profileId // valid UUID
                        },
                        'http_status': 400
                    }
                }
            }

        }
    },

    getMockBody(serviceJson) {
        return { ...{ output: mockOutputBody, input: mockInputBody }, ...serviceJson }
    },

    getSpinwheelServices() {
        let service = { service: 'spinwheel' }
        return {
            create: { ...{ 'endpoint': 'create-user' }, ...service },
            verify: { ...{ 'endpoint': 'verify-user' }, ...service },
            getuser: { ...{ 'endpoint': 'get-user' }, ...service },
        }
    },

    async createMockUserForKBA(userData, userId, profileId) {
        //Setting Mock
        this.setProfile(userData.firstname, userData.lastname, userData.dob)
        this.setInputBody(this.getCreateProfileBody(userData.dob, userData.phoneNumber).input)
        this.setOutputBody(this.getCreateProfileBody(userData.dob, userData.phoneNumber, userId, profileId).output.errors.error400Kba.response, this.getCreateProfileBody().output.errors.error400Kba.http_status)

        let mockBody = this.getMockBody(this.getSpinwheelServices().create)

        logger.log(`createMockUserForKBA | Mock Request body: ${JSON.stringify(mockBody)}`)
        return await mockServiceApi.createMock(mockBody)

    },

    async deleteMock(mockId) {
        await mockServiceApi.deleteMock(mockId)
    }

}