import { ExchangeResponse, IPairPricesResponse } from 'types/data'

export type ExchangeState = {
  loading?: boolean
  exchangeData: ExchangeResponse | null
  pairPricesData: IPairPricesResponse | null
  paymentsLoading: boolean
}
