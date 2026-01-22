import { RootState } from 'state'

export const getHistorySelector = (state: RootState) => state.transactionHistory
