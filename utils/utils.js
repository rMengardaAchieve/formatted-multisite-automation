/**
 * @author drodriguezFDR
 * @date 08-25-2022
*/

const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')
const secretManager = require('@ffn/automation-core/utils/google_cloud/secret_manager.js')
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args))
const xml2js = require('xml2js')
const logger = require('@ffn/automation-core/utils/wdio/logger.js')
const argv = require('yargs').argv
const allowedBrands = ['achieve', 'fdr']
const defaultBrand = allowedBrands[0]
const msConst = require('../data/constants/multisite_constants.js')

module.exports = {
    isAchieveExecution() {
        return this.getBrandConfig() == defaultBrand
    },

    isEphemeral() {
        let envs = Object.keys(environmentUtil.getEnvironmentList())
            .map(function (key) {
                return environmentUtil.getEnvironmentList()[key]
            })

        envs.push('prd') // Adding PRD env support

        if (!envs.includes(environmentUtil.getEnvironment())) {
            return true
        } else {
            return false
        }
    },

    getBrandConfig() {
        let brand = defaultBrand //Default brand
        if ((browser && browser.options && browser.options.testData && browser.options.testData != 'undefined') && allowedBrands.includes(browser.options.testData)) {
            brand = browser.options.testData
        } else if (argv.brand != undefined && allowedBrands.includes(argv.brand)) {
            brand = argv.brand
        }

        return brand
    },

    getEnvConfig() {
        if (this.isEphemeral()) {
            //Setting each ephemeral env as dev
            return environmentUtil.getEnvironmentList().develop
        } else {
            return environmentUtil.getEnvironment()
        }
    },

    getEnvFixed() {
        return environmentUtil.getEnvironment() == 'staging' ? 'stg' : environmentUtil.getEnvironment()
    },

    getOldEnvFormat() {
        let env = environmentUtil.getEnvironment()
        if (env == 'stg') env = 'staging'

        return env
    },

    getEnvFixedCapitalized() {
        return (this.getEnvFixed()).charAt(0).toUpperCase() + (this.getEnvFixed()).slice(1)
    },

    async getSecretData(variableName) {
        if (argv.local && argv.local != 'undefined') {
            const localEnv = require('../local_env.js')
            // This file should be placed on your local. It contains values for the following secrets:
            //[acx_stg_oauth_user,acx_stg_oauth_pass, acx_stg_oauth_growth_user, acx_stg_oauth_growth_pass,
            // acx_stg_auth0_client_id, acx_stg_auth0_client_secret]
            logger.log('getSecretData | Verifying variable exists on local_env.js')
            if (localEnv[variableName] === undefined || localEnv[variableName] === '') {
                throw new Error(`Variable ${variableName} not found on local_env.js`)
            }
            return localEnv[variableName]
        } else {
            return await secretManager.getSecret(variableName)
        }
    },

    getRandomPass() {
        const d = new Date()
        return `PassQa${d.getTime()}`
    },

    capitalizeString(text) {
        return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase()
    },

    capitalizeEachWord(text) {
        return text.replace(/\b[a-z]/g, match => match.toUpperCase())
    },

    removeAdditionalSpacing(text) {
        return text.replace(/\s+/g, ' ').trim()
    },

    normalizeStrForSpaceAndBreak(text, startTrim = true, endTrim = true) {
        if (text === null || text === undefined) return ''
        let normalized = String(text)
        if (startTrim) normalized = normalized.replace(/^\s+/, '')
        if (endTrim) normalized = normalized.replace(/\s+$/, '')
        return normalized
    },

    normalizeQuotesOnStr(str) {
        return str
            ?.normalize('NFKC')
            .replace(/['\u2018\u2019]/g, "'")
            .replace(/\s+/g, ' ')
            .trim()
    },

    async urlValidator(url) {
        try {
            const response = await fetch(url)
            return !(response.status == 404 || response.status == 500)
        } catch (error) {
            return false
        }
    },

    isIp(ip) {
        const regexExp = /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/gi
        return regexExp.test(ip)
    },

    daysBetweenTwoDates(date1, date2) {
        let difference = date1.getTime() - date2.getTime()
        let totalDays = (Math.ceil(difference / (1000 * 3600 * 24))).toString().replace('-', '')
        return totalDays
    },

    parseToFloatFormattedCurrency(formattedCurrency) {
        return parseFloat(formattedCurrency.replace(/[^\d\\.]/g, ''))
    },

    async parseXml2Json(xml) {
        return await xml2js.parseStringPromise(xml)
    },

    async maximizeIfBrowserEdgeBS() {
        //Fix for Edge browser on BrowserStack. Resolution capabilities is not working and they are using a mobile resolution.
        if (argv.platform !== undefined && (argv.platform == 'w10Edge' || argv.platform == 'w11Edge')) await browser.maximizeWindow()
    },

    formatNumberToThousands(amount) {
        return (new Intl.NumberFormat('en-US').format(amount || 0).split(',')[0])
    },

    getFormattedAmount(amount) {
        return '$' + new Intl.NumberFormat('en-US').format(amount)
    },

    formatValueToStringCurrency(value) {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0, minimumFractionDigits: 0, }).format(value)
    },

    formatDollarAmount(amount, decimal = 0) {
        if (typeof amount !== 'number') return 0
        // Convert the number to a fixed decimal string to ensure two decimal places
        const fixedDecimal = Math.ceil(amount).toFixed(decimal)
        // Convert the number to a string with commas for thousands, millions, etc.
        const withCommas = fixedDecimal.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
        return withCommas
    },

    /**
     * @param {*} date API Format: YYYY-MM-DD. Will return same format if is not YYYY-MM-DD
     */
    formatApiDateToUSformat(date, splitChar = '/') {
        let formattedDate = date
        if (date.match(/^\d{4}-\d{2}-\d{2}$/)) {
            const splittedDate = date.split('-')
            formattedDate = splittedDate[1] + splitChar + splittedDate[2] + splitChar + splittedDate[0]
        }
        return formattedDate

    },

    limitStringLength(string = '', length = 110, decorator = '...', limitInWord = false) {
        if (string === null) return ''
        if (
            limitInWord &&
            string?.length > length &&
            string.substring(length, length + 1) !== ' ' &&
            string.substring(length - 1, length) !== ' '
        ) {
            return (
                `${string.substring(0, length)}` +
                string.substring(length, string?.length).split(' ')?.[0] +
                `${decorator}`
            )
        } else {
            return string?.length > length ? string.substring(0, length) + `${decorator}` : string
        }
    },

    slugify(slug) {
        return ('/' + slug.toLowerCase()
            .replace(/ /g, '-')
            .replace(/[^\w-]+/g, '')
            .replace(/--/g, '-')
            .replace(/^-|-$/g, '')
        )
    },

    cleanExperimentalUrl(url) {
        return url.includes('?utm_source') ? url.slice(0, url.indexOf('?utm_source')) : url
    },

    generateInvalidEmail() {
        // Possible invalid characters to include
        const invalidChars = 'abc!"#$%&\'()*+,/:;.<=>?@[\\]^`{|}~'

        // Generate a random length for the email parts
        const localPartLength = Math.floor(Math.random() * 5) + 1 // 1 to 5 characters
        const domainPartLength = Math.floor(Math.random() * 5) + 1 // 1 to 5 characters

        // Generate the local part with random invalid characters
        let localPart = ''
        for (let i = 0; i < localPartLength; i++) {
            localPart += invalidChars.charAt(Math.floor(Math.random() * invalidChars.length))
        }

        // Generate the domain part with random letters (could be invalid if it doesn't include a TLD)
        let domainPart = ''
        for (let i = 0; i < domainPartLength; i++) {
            domainPart += String.fromCharCode(97 + Math.floor(Math.random() * 26))
        }

        // Randomly decide not to include '@' symbol or use an invalid domain format
        const includeAtSymbol = Math.random() < 0.5
        const email = includeAtSymbol ? `${localPart}@${domainPart}` : `${localPart}${domainPart}`

        return email
    },

    generateInvalidPhoneNumber() {
        // Define invalid start sequences for the phone number
        const invalidStarts = ['000', '123', '999', '111', '222', '333', '444', '555', '666', '777', '888', '911', '411', '555']

        // Randomly choose one of the invalid starting sequences
        const start = invalidStarts[Math.floor(Math.random() * invalidStarts.length)]

        // Generate the remaining digits randomly to complete the 10-digit format
        let remainingDigits = ''
        for (let i = 0; i < 7; i++) {
            remainingDigits += Math.floor(Math.random() * 10).toString()
        }

        // Combine the chosen start sequence with the randomly generated remaining digits
        return start + remainingDigits

    },

    generateRandomDOBUnder18() {
        const today = new Date()
        const eighteenYearsAgo = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate())
        const oneDayOld = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1)

        // Calculate a random date between one day old and eighteen years ago
        const randomDate = new Date(oneDayOld.getTime() + Math.random() * (eighteenYearsAgo.getTime() - oneDayOld.getTime()))

        // Extract the month, day, and year as integers
        const month = randomDate.getMonth() + 1
        const day = randomDate.getDate()
        const year = randomDate.getFullYear()

        // Format the month and day to ensure they are always two digits
        const formattedMonth = month < 10 ? '0' + month : month.toString()
        const formattedDay = day < 10 ? '0' + day : day.toString()

        // Combine the formatted month, day, and year into the final string
        return formattedMonth + formattedDay + year.toString()
    },

    generateRandomDOBOver18() {
        const today = new Date()
        const year = today.getFullYear()
        const minYear = year - 123 // Oldest possible year
        const maxYear = year - 18 // Youngest possible year

        // Generate a random year between minYear and maxYear
        const randomYear = Math.floor(Math.random() * (maxYear - minYear + 1)) + minYear

        // Generate a random month (1 to 12)
        const randomMonth = Math.floor(Math.random() * 12) + 1

        // We'll allow up to 28 to ensure it works for February.
        const randomDay = Math.floor(Math.random() * 28) + 1

        // Format the month and day to ensure two digits
        const formattedMonth = String(randomMonth).padStart(2, '0')
        const formattedDay = String(randomDay).padStart(2, '0')

        // Concatenate to get the final string
        return `${formattedMonth}${formattedDay}${randomYear}`
    },

    isUrlEndingWithPagePath(url, pagePath) {
        // Create a URL object from the input URL to easily extract the pathname, ignoring search and hash
        const parsedUrl = new URL(url)

        // Normalize pathname to remove trailing '/'
        let pathname = parsedUrl.pathname.endsWith('/') ? parsedUrl.pathname.slice(0, -1) : parsedUrl.pathname

        // Normalize pagePath to ensure it starts without '/' and remove trailing '/'
        let normalizedPagePath = pagePath.startsWith('/') ? pagePath.slice(1) : pagePath
        normalizedPagePath = normalizedPagePath.endsWith('/') ? normalizedPagePath.slice(0, -1) : normalizedPagePath

        // Check if the pathname ends with the normalized pagePath
        return pathname.endsWith(normalizedPagePath)
    },

    replaceMultisiteVars(text) {
        if (!text) return text
        const regex = /\[\((.*?)\)\]/g // Looking for [(VARIABLE_NAME)]
        return text.replace(regex, (match, varName) => {
            if (msConst[varName]) {
                return msConst[varName]
            }
            logger.log(`Variable ${varName} not found on multisite_constants.js`)
            return match // If no replacement, return original placeholder
        })
    },

    removeQueryParameters(urlString) {
        try {
            const url = new URL(urlString)
            url.search = ''
            return url.toString()
        } catch (error) {
            return urlString.split('?')[0]
        }
    }
}
