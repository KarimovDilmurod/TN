import { ExchangesData } from 'types/data'

export type HistoryState = {
  getHistoryLoading?: boolean
  historyData: ExchangesData[]
  assetHistoryData: ExchangesData[]

  getTransactionHistoryDetailLoading?: boolean
}
