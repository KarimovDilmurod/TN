import { createAsyncThunk } from '@reduxjs/toolkit'
import apiClient from 'api/instance'
import R from 'res'
import {
  ExchangeResponse,
  ExchangeSwapParams,
  IBuyParams,
  IPairPricesResponse,
  IPostPaymentsParams,
  IPostPaymentsResponse,
  ISellParams,
} from 'types/data'

export const exchangeSwapAction = createAsyncThunk<
  ExchangeResponse,
  {
    data: ExchangeSwapParams
    onSuccess?: (response: ExchangeResponse) => void
    onError?: (e: any) => void
  }
>('exchange/swap', async arg => {
  try {
    const { data: response } = await apiClient.post<ExchangeResponse>(
      R.urls.API_EXCHANGE_SWAP,
      arg.data,
    )

    arg.onSuccess?.(response)
    return response
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})

export const exchangeBuyAction = createAsyncThunk<
  ExchangeResponse,
  {
    data: IBuyParams
    onSuccess?: (response: ExchangeResponse) => void
    onError?: (e: any) => void
  }
>('exchange/buy', async arg => {
  try {
    const { data: response } = await apiClient.post<ExchangeResponse>(
      R.urls.API_EXCHANGE_BUY,
      arg.data,
    )

    arg.onSuccess?.(response)
    return response
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})

export const exchangeSellAction = createAsyncThunk<
  ExchangeResponse,
  {
    data: ISellParams
    onSuccess?: (response: ExchangeResponse) => void
    onError?: (e: any) => void
  }
>('exchange/sell', async arg => {
  try {
    const { data: response } = await apiClient.post<ExchangeResponse>(
      R.urls.API_EXCHANGE_SELL,
      arg.data,
    )

    arg.onSuccess?.(response)
    return response
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})

export const getPairPricesAction = createAsyncThunk<IPairPricesResponse>(
  'pairPrices/get',
  async () => {
    try {
      const { data: response } = await apiClient.get<IPairPricesResponse>(
        R.urls.API_EXCHANGE_PAIR_PRICES,
      )
      return response
    } catch (e: any) {
      throw e
    }
  },
)

// payments actions
export const postPaymentsAction = createAsyncThunk<
  IPostPaymentsResponse,
  {
    data: IPostPaymentsParams
    onSuccess?: (response: IPostPaymentsResponse) => void
    onError?: (e: any) => void
  }
>('payments/post', async arg => {
  try {
    const { data: response } = await apiClient.post<IPostPaymentsResponse>(
      R.urls.API_PAYMENTS,
      arg.data,
    )

    arg.onSuccess?.(response)
    return response
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})
