/**
* @author mhuang
* @date 03-27-23
*/

const SharedAppTrustMarkers = require('../shared_components/shared_app_trust_markers.js')
const contentful = require('../../../utils/contentful.js')

class GoodTrustMarkers extends SharedAppTrustMarkers {    
    // contentful db
    async eyebrowContent() { return contentful.getEntryText('5KzgTkOB9Um1ONHTFHLQC6') }
    async subtitleContent() { return await contentful.getEntryText('6P5ZdMCpdZA915siYtdNnt') }
    async cardContent() { return await contentful.getEntryText('5dJmqVl4BLyNdyFDBEWLRI') }
}

module.exports = GoodTrustMarkers