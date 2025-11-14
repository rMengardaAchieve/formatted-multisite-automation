/**
 * @author drodriguezFDR
 * @date 06-19-2023
*/

const logger = require('@ffn/automation-core/utils/wdio/logger')
const utils = require('../utils')
const axios = require('axios').default
const growthApiRoute = `https://achieve.${utils.getEnvFixed()}.ffngcp.com/get-started/api`
const { fullApp } = require('../../data/acx_auth/leads_data.js').getLeads()
const sessionID = '11b920b5-c6c0-4008-85e7-babfd47f6701'

module.exports = {

    async createLead() {
        const body = {
            'session_id': sessionID,
            'origin': `https://achieve.${utils.getEnvFixed()}.ffngcp.com`,
            'variant_id': 602,
            'uls_data': {
                'userAgent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'
            },
            'utm_params': {},
            'queryParams': {},
            'profile_id': null,
            'createNewULSRecordPerProfileId': false
        }
        try {
            logger.log(`${growthApiRoute}/leads`)
            logger.log(body)
            return await axios.post(`${growthApiRoute}/leads`, body).then(response => {

                logger.log('createLead | Result: ', JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('createLead | Error | ', error)
            throw (error)
        }
    },

    async updateLead(leadInfo, email, pi) {
        let body = {
            'first_name': pi.firstname == null ? 'QualityOne' : pi.firstname,
            'last_name': pi.lastname == null ? 'Integration' : pi.lastname,
            'dob': pi.dob == null ? '1956-04-01' : pi.dob,
            'phone': pi.phone == null ? '+12562429370' : pi.phone,
            'email': email,
            'street': pi.street == null ? '3660 HIGHWAY 267 S' : pi.street,
            'street2': '',
            'ssn': null,
            'city': pi.city == null ? 'Beebe' : pi.city,
            'state': pi.state == null ? 'AR' : pi.state,
            'zip': pi.zip == null ? '72012' : pi.zip,
            'is_home_owner': pi.isHomeOwner == true ? 'yes' : 'no',
            'loan_amount': 13500,
            'loan_purpose': 'credit_card_refinance',
            'coapp_first_name': '',
            'coapp_last_name': '',
            'coapp_dob': '',
            'coapp_income': 0,
            'year_gross_income': 139000,
            'cerebro_pid': leadInfo.cerebro_pid,
            'user_id': leadInfo.user_id,
            'uls_leadUUID': leadInfo.uls_leadUUID,
            'session_id': sessionID,
            'targeted_products': ['fdr', 'fplus', 'lendage'],
            'origin': `https://achieve.${utils.getEnvFixed()}.ffngcp.com`,
            'utmMedia': 'organic',
            'utmMedium': 'organic',
            'utmSource': 'achieve_organic_web',
        }

        try {
            logger.log(`${growthApiRoute}/leads/updateLead`)
            logger.log(body)
            return await axios.patch(`${growthApiRoute}/leads/updateLead`, body).then(response => {

                logger.log('updateLead | Result: ', JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('updateLead | Error | ', error)
            throw (error)
        }
    },

    async creditReportOfferts(leadUserInfo, loanInfo) {
        const body = {
            'zip': loanInfo.zip,
            'city': loanInfo.city,
            'state': loanInfo.state,
            'origin': `https://achieve.${utils.getEnvFixed()}.ffngcp.com`,
            'street': loanInfo.street,
            'street2': '',
            'user_id': leadUserInfo.user_id,
            'session_id': sessionID,
            'cerebro_pid': leadUserInfo.cerebro_pid,
            'targeted_products': [
                'fdr', 'fplus', 'lendage'
            ],
            'evaluate_tracking_data': {
                'utm_term': '23851300474590348',
                'userAgent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.6 Mobile/15E148 Safari/604.1',
                'utm_media': 'facebook',
                'utm_medium': 'social',
                'utm_source': 'achieve_fb_mp',
                'utm_adgroup': '23851300474850348',
                'utm_content': '23851300474590348',
                'utm_campaign': '23851300474860348',
                'unique_identifier': '2096765c-a426-442f-b126-816d10ed9557'
            }
        }

        try {
            return await axios.post(`${growthApiRoute}/credit-report-offers`, body).then(response => {
                logger.log('creditReportOfferts | Result: ', JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('creditReportOfferts | Error | ', error)
            throw (error)
        }
    },

    async transactions(leadUserInfo, loanInfo) {

        let body = {
            'session_id': sessionID,
            'cerebro_pid': leadUserInfo.cerebro_pid,
            'user_id': leadUserInfo.user_id,
            'evaluate_tracking_data': {
                'userAgent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_14_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/103.0.0.0 Safari/537.36',
                'unique_identifier': '48ca36fe-58cd-4f20-bbbc-7dcf23be5f5a'
            },
            'origin': `https://achieve.${utils.getEnvFixed()}.ffngcp.com`,
            'street': loanInfo.street,
            'street2': '',
            'city': loanInfo.city,
            'state': loanInfo.state,
            'zip': loanInfo.zip,
        }

        try {
            return await axios.patch(`${growthApiRoute}/db/transactions`, body).then(response => {

                logger.log('transactions | Result: ', JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('transactions | Error | ', error)
            throw (error)
        }
    },

    async evaluateOffers(leadUserInfo) {

        let body = {
            'session_id': sessionID,
            'cerebro_pid': leadUserInfo.cerebro_pid,
            'user_id': leadUserInfo.user_id,
            'coapp_first_name': '',
            'coapp_last_name': '',
            'coapp_dob': '',
            'evaluate_tracking_data': {
                'userAgent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_14_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/103.0.0.0 Safari/537.36',
                'unique_identifier': '48ca36fe-58cd-4f20-bbbc-7dcf23be5f5a'
            },
            'origin': `https://achieve.${utils.getEnvFixed()}.ffngcp.com`
        }

        try {
            return await axios.post(`${growthApiRoute}/evaluate-offers`, body).then(response => {

                logger.log('evaluateOffers | Result: ', JSON.stringify(response.data))
                return response.data
            })
        } catch (error) {
            logger.log('evaluateOffers | Error | ', error)
            throw (error)
        }

    },

    /**
     * 
     * @param {*} email 
     * @param {*} expectedProviders Allowed providers: lendage, fdr and fplus. If some provider is false we are going to validate is not present on the offers.
     * @param {*} loanInfo Allow personalInfo data. You can see all required data on updateLead method.
     */
    async createLoanApplication(email, expectedProviders = { lendage: false, fdr: false, fplus: false }, loanInfo = fullApp) {
        logger.log(`createLoanApplication | Creating loan application for email: ${email}`)
        loanInfo.isHomeOwner = expectedProviders.lendage

        //Creating lead and updating lead information
        let leadUserInfo = await this.createLead()
        logger.log(`createLoanApplication | Lead information: ${JSON.stringify(leadUserInfo)}`)
        await this.updateLead(leadUserInfo, email, loanInfo)

        //Only for FDR offers
        await this.creditReportOfferts(leadUserInfo, loanInfo)
        await this.transactions(leadUserInfo, loanInfo)
        //Evaluating offers and verify expected offers
        let evaluate = await this.evaluateOffers(leadUserInfo)
        logger.log(evaluate.offers)
        await this.validateOffers(evaluate.offers, expectedProviders)
        return evaluate
    },

    async validateOffers(loanOffers, expectedProviders) {
        for (const key in expectedProviders) {
            if (Object.prototype.hasOwnProperty.call(expectedProviders, key)) {
                await this.validateProvider(loanOffers, key, expectedProviders[key])
            }
        }
    },

    async validateProvider(loanOffers, provider, shouldExist = true) {
        logger.log(`validateProvider | ${provider} provider, should exist? ${shouldExist}`)
        let isProviderPresent = false
        loanOffers.forEach((element) => {

            if (element.provider == provider) {
                logger.log(`validateProvider | ${provider} found!!`)
                isProviderPresent = true
            }
        })

        if (shouldExist) {
            await browser.addStep(`Verifying provider ${provider} exist on the offers object`, isProviderPresent)
        } else {
            await browser.addStep(`Verifying provider ${provider} is not present on the offers object`, isProviderPresent === false)
        }
    }

}