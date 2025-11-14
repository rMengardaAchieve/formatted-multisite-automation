const environmentUtil = require('@ffn/automation-core/utils/wdio/environment_service.js')

module.exports = {
    getLoansMetadata() {
        return this.loansMetadata[environmentUtil.getEnvironment()]
    },
    loanTypes: {
        apl: {
            cplus: 'cplus',
            fplus: 'fplus',
            apl: 'apl' //This will be used for loans/APIs are using apl as unique product.
        },
        ahl: {
            ahl: 'ahl',
            lendage: 'lendage' //This will be used for loans/APIs are using apl as unique product.
        },
        ar: {
            ar: 'ar',
            fdr: 'fdr'
        }
    },
    loanStates: {
        apl: {
            caughtUp: 'caughtUp',
            paymentDue: 'paymentDue',
            pastDue: 'pastDue',
            defaulted: 'defaulted',
            closed: 'closed',
            paid: 'paidInFull',
            sold: 'sold'
        },
        hub: {
            prospect: 'PRODUCT_INTERACTION_STATUS_TYPE_PROSPECT',
            applicant: 'PRODUCT_INTERACTION_STATUS_TYPE_APPLICANT',
            customer: 'PRODUCT_INTERACTION_STATUS_TYPE_CUSTOMER'
        }
    },
    loansMetadata: {
        dev: {
            aplMetadata: [{ 'business_id': 'ffam', 'key': 'cifno', 'value': '477959' }]
        },
        stg: {
            arMetadata: [
                {
                    'business_id': 'ar',
                    'key': 'fdr_applicant_id',
                    'value': '495b8aee96dd726'
                },
                {
                    'business_id': 'ar',
                    'key': 'firebase_id',
                    'value': 'RZulyUPb76vQcVquUMYT'
                }
            ],
            aplMetadata: [{ 'business_id': 'ffam', 'key': 'cifno', 'value': '459316' }],
            aalMetadata: [{ 'business_id': 'ffam', 'key': 'cifno', 'value': '907521' }]
        }
    },
    userSSRInfo: {
        customerWithNotification: { card: true, notification: true },
        customerWithoutNotification: { card: true, notification: false }
    },
    performanceScore: {
        apl: { minScore: 88, baseline: 91 },
        ahl: { minScore: 87, baseline: 90 },
        ar: { minScore: 95, baseline: 99 },
        noOffers: { minScore: 96, baseline: 99 }
    }
}