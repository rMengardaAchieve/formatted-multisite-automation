/**
 * @author drodriguezFDR
 * @date 07-15-2024
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const utils = require('../../utils.js')
const oauthApi = require('../oauth-api.js')
const axios = require('axios').default
const mockServiceRoute = `https://platform-api.${utils.getEnvFixed()}.ffngcp.com/mock/response/v2/responses`

module.exports = {

    async getAllMocks() {
        let token = await oauthApi.getAcxDashboardToken()
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        }
        try {
            return await axios.get(`${mockServiceRoute}/service/spinwheel`, config).then(response => {
                return response.data
            })
        } catch (error) {
            logger.log('getAllMocks | Error', error)
            throw (error)
        }
    },

    async getMockById(mockId) {
        let token = await oauthApi.getAcxDashboardToken()
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            },
            body: {}
        }
        try {
            return await axios.get(`${mockServiceRoute}/id/${mockId}`, config).then(response => {

                //logger.log('getSpinwheelProfileData | Result: ', JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('getMockById | Error', error)
            throw (error)
        }
    },

    async createMock(requestBody) {
        let token = await oauthApi.getAcxDashboardToken()
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        }
        try {
            return await axios.post(`${mockServiceRoute}`, requestBody, config).then(response => {
                logger.log('createMock | Created mock: ' + JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('createMock | Error', error)
            throw (error)
        }
    },

    async deleteMock(mockId) {
        let token = await oauthApi.getAcxDashboardToken()
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            }
        }
        try {
            logger.log(`Mock Service API | deleteMock | Removing mock: ${mockId}`)
            return await axios.delete(`${mockServiceRoute}/${mockId}`, config).then(response => {
                return response.data
            })
        } catch (error) {
            logger.log('deleteMock | Error', error)
            throw (error)
        }
    }

}