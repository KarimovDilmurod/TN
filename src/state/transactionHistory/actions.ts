import { createAsyncThunk } from '@reduxjs/toolkit'
import apiClient from 'api/instance'
import R from 'res'
import {
  ExchangesData,
  ITransactionHistoryParams,
  TransactionHistoryResponse,
} from 'types/data'

export const transactionHistoryAction = createAsyncThunk<
  TransactionHistoryResponse,
  {
    data: ITransactionHistoryParams
    onSuccess?: (response: TransactionHistoryResponse) => void
    onError?: (e: any) => void
  }
>('historyTransaction/get', async arg => {
  try {
    const { data } = arg
    const page = data.page >= 0 ? data.page : 0
    const pageSize = data.pageSize > 0 ? data.pageSize : 10

    const response = await apiClient.get<TransactionHistoryResponse>(
      R.urls.API_EXCHANGE_TRANSACTION_HISTORY,
      {
        params: {
          ...data,
          page: page,
          pageSize: pageSize,
          sort: 'opened,DESC',
        },
      },
    )
    arg.onSuccess?.(response.data)
    return response.data
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})

export const getHistoryByAsset = createAsyncThunk<
  TransactionHistoryResponse,
  {
    data: ITransactionHistoryParams
    onSuccess?: (response: TransactionHistoryResponse) => void
    onError?: (e: any) => void
  }
>('historyByAsset/get', async arg => {
  try {
    const { data } = arg
    const page = data.page >= 0 ? data.page : 0
    const pageSize = data.pageSize > 0 ? data.pageSize : 10

    const response = await apiClient.get<TransactionHistoryResponse>(
      R.urls.API_EXCHANGE_TRANSACTION_HISTORY,
      {
        params: {
          ...data,
          page: page,
          pageSize: pageSize,
          sort: 'opened,DESC',
        },
      },
    )
    arg.onSuccess?.(response.data)
    return response.data
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})

export const getTransactionHistoryDetailAction = createAsyncThunk<
  ExchangesData,
  {
    id: string
    onSuccess?: (response: ExchangesData) => void
    onError?: (e: any) => void
  }
>('transactionHistory/getDetail', async arg => {
  try {
    const { data: response } = await apiClient.post<{
      detailedInfo: ExchangesData
    }>(R.urls.API_TRANSACTION_HISTORY_DETAIL, { transactionId: arg.id })

    arg.onSuccess?.(response.detailedInfo)
    return response.detailedInfo
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})
