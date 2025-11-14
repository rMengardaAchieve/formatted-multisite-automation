const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')

module.exports = {

    getUsers() {
        return this[environmentUtil.getEnvironment()]
    },
    getEhTrackingPageData() {
        return {
            pageTitle: this.trackingPageTitle,
            pageName: this.trackingPageName,
            pagePath: this.trackingPagePath,
        }
    },
    pages: {
        offer: {

        },
        product: {
            getChangePassword(repoName) {
                return {
                    'application': `${repoName}`,
                    'application_data': {
                        ...this.getCommonApplicationDataWithFlowEvent(this.ehTrackingPageData), ...{
                            'flow_step_name': 'undefined | Products: Header SubNav Click'
                        }
                    },
                    'event_action': 'event',
                    'event_name': `${repoName} | Products - Header SubNav Click`,
                }
            }
        }
    }
}