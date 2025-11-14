const utils = require('../../../utils/utils')

module.exports = {
    overviewApiInfo: {
        offers: {
            apl: {
                provider: 'fplus',
                link: null,
                phone: '(833) 435-2020'
            },
            ahl: {
                provider: '${productType}',
                link: `https://achieveloans.${utils.getEnvFixed()}.lndgcp.com/engagement/registration/efs/v2/leads/registration?`,
                phone: null
            },
            ar: {
                provider: '${productType}',
                link: `https://achieve.${utils.getEnvFixed()}.ffngcp.com/resolve-debt/enroll/steps/transfer?`,
                phone: null
            }
        },
        notifications: {
            apl: {
                type: 'Achieve Personal Loan',
                message: 'Call us to complete your Personal Loan Application.',
                ctaText: 'Call',
                url: null,
                phone: '(833) 435-2020',
                color: 'yellow'
            },
            ahl: {
                type: 'Achieve Home Loan',
                message: 'Now is a good time to complete your Home Equity Loan Application.',
                ctaText: 'Continue application',
                url: `https://achieveloans.${utils.getEnvFixed()}.lndgcp.com/engagement/registration/efs/v2/leads/registration?`,
                phone: null,
                color: 'yellow'
            },
            ar: {
                type: 'Achieve Resolution',
                message: 'A settlement offer needs your approval quickly.',
                ctaText: 'View settlement',
                url: `https://achieve.${utils.getEnvFixed()}.ffngcp.com/dashboard/resolution/notifications/alerts`,
                phone: null,
                color: 'red'
            }
        },
        products: {
            apl: {
                status: 'PRODUCT_INTERACTION_STATUS_TYPE_CUSTOMER',
                provider: '${productType}',
                link: `https://achieve.${utils.getEnvFixed()}.ffngcp.com/dashboard/personal-loans`
            },
            ahl: {
                status: 'PRODUCT_INTERACTION_STATUS_TYPE_CUSTOMER',
                link: 'https://www.achieveloansservicing.com/',
                provider: 'lendage'
            },
            ar: {
                status: 'PRODUCT_INTERACTION_STATUS_TYPE_CUSTOMER',
                provider: 'fdr',
                outstanding_sif_to_approve: '${hasSif}',
                next_draft_date: '${draftDate}',
                draft_amount: '${programDeposit}',
                draft_frequency: 'Biweekly',
                link: `https://achieve.${utils.getEnvFixed()}.ffngcp.com/dashboard/debt-relief`
            },
        }
    }
}