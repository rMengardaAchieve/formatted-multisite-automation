/**
* @author rmengarda
* @date 05-19-2025
*/

const contentful = require('../../../../utils/contentful.js')
const SharedCloserStatement = require('../../shared_components/shared_landing_page_closer_statement.js')

class DebtConsolidationMPNBCloserStatement extends SharedCloserStatement {
    async getCloserStatement() { return await contentful.getEntryText('7yqZHxCgZ5dMqTK17Yh1DG') }
}

module.exports = DebtConsolidationMPNBCloserStatement