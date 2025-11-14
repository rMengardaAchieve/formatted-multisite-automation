const { loanStates, loanTypes } = require('../achieve/dashboard_data')

module.exports = {
    aplLoansData: {
        caughtUpAutoPayOn: { paidPct: '0', dueAmount: 'None', autopay: 'On', loanState: loanStates.apl.caughtUp, loanProgram: loanTypes.apl.fplus },
        caughtUpAutoPayOff: { paidPct: '0', dueAmount: 'None', autopay: 'Off', loanState: loanStates.apl.caughtUp, loanProgram: loanTypes.apl.fplus },
        paymentDue: { paidPct: '0', autopay: 'On', loanState: loanStates.apl.paymentDue, loanProgram: loanTypes.apl.fplus },
        pastDue: { paidPct: '0', autopay: 'On', starterDate: '2021-02-05', loanState: loanStates.apl.pastDue, loanProgram: loanTypes.apl.fplus },
        defaulted: { loanState: loanStates.apl.defaulted, loanProgram: loanTypes.apl.fplus },
        closed: { loanState: loanStates.apl.closed, loanProgram: loanTypes.apl.fplus },
        paidInFull: { paidPct: '0', loanState: loanStates.apl.paid, loanProgram: loanTypes.apl.fplus },
        sold: { loanState: loanStates.apl.sold, loanProgram: loanTypes.apl.fplus }
    },
    arLoansData: {
        stg: {
            userWithoutSettlement: { frequency: 'Biweekly', programDeposit: '265.00', draftDate: '', hasSif: false },
            userWithSettlement: { frequency: 'Biweekly', programDeposit: '618.00', draftDate: '', hasSif: true }
        },
        prd: {
            userWithoutSettlement: { frequency: 'Biweekly', programDeposit: '94.00', draftDate: '2023-10-26' },
            userWithSettlement: { frequency: 'Biweekly', programDeposit: '85.00', draftDate: '2023-10-15' }
        }
    }
}