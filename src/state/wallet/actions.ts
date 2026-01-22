import { createAction, createAsyncThunk } from '@reduxjs/toolkit'
import apiClient from 'api/instance'
import { Platform } from 'react-native'
import RNFS from 'react-native-fs'
import R from 'res'
import {
  INetworkFeeRequest,
  INetworkFeeResponse,
  IReceiveDocumentRequest,
  ISendReceiveRespose,
  ISendRequest,
  ITransaction,
  ITransactionFeeRequest,
  ITransactionFeeResponse,
  IWalletResponse,
} from 'types/data'

export const walletSendAction = createAsyncThunk<
  ISendReceiveRespose,
  {
    data: ISendRequest
    onSuccess?: (response: ISendReceiveRespose) => void
    onError?: (e: any) => void
  }
>('wallet/send', async arg => {
  try {
    const formData = new FormData()

    for (let i = 0; i < (arg.data.documents?.length || 0); i++) {
      const doc = arg.data.documents![i]

      let fileUri = doc.uri

      if (Platform.OS === 'android' && fileUri.startsWith('content://')) {
        const destPath = `${RNFS.TemporaryDirectoryPath}/${doc.name || `document_${i}`}`
        await RNFS.copyFile(fileUri, destPath)
        fileUri = `file://${destPath}`
      }

      formData.append('documents', {
        uri: fileUri,
        type: doc.type || 'application/pdf',
        name: `document_${i}.pdf`,
      } as any)
    }

    const { data: response } = await apiClient.post<ISendReceiveRespose>(
      R.urls.API_SEND_TRANSACTION,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        params: {
          amount: Number(arg.data.amount),
          address: arg.data.address,
          asset: arg.data.asset,
          network: arg.data.network,
        },
      },
    )

    arg.onSuccess?.(response)
    return response
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})

// export const walletReceiveAction = createAsyncThunk<
//   ISendReceiveRespose,
//   {
//     data: IReceiveRequest
//     onSuccess?: (response: ISendReceiveRespose) => void
//     onError?: (e: any) => void
//   }
// >('wallet/receive', async arg => {
//   try {
//     const { data: response } = await apiClient.post<ISendReceiveRespose>(
//       R.urls.API_RECEIVE_TRANSACTION,
//       arg.data,
//     )

//     arg.onSuccess?.(response)
//     return response
//   } catch (e: any) {
//     arg.onError?.(e.response)
//     throw e
//   }
// })

export const walletReceiveAction = createAsyncThunk<
  ISendReceiveRespose,
  {
    data: IReceiveDocumentRequest
    onSuccess?: (response: ISendReceiveRespose) => void
    onError?: (e: any) => void
  }
>('wallet/receive', async arg => {
  try {
    const formData = new FormData()

    for (let i = 0; i < (arg.data.documents?.length || 0); i++) {
      const doc = arg.data.documents![i]

      let fileUri = doc.uri

      if (Platform.OS === 'android' && fileUri.startsWith('content://')) {
        const destPath = `${RNFS.TemporaryDirectoryPath}/${doc.name || `document_${i}`}`
        await RNFS.copyFile(fileUri, destPath)
        fileUri = `file://${destPath}`
      }

      formData.append('documents', {
        uri: fileUri,
        type: doc.type || 'application/pdf',
        name: `document_${i}.pdf`,
      } as any)
    }

    const { data: response } = await apiClient.post<ISendReceiveRespose>(
      R.urls.API_RECEIVE_TRANSACTION,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        params: {
          asset: arg.data.asset,
          network: arg.data.network,
        },
      },
    )

    arg.onSuccess?.(response)
    return response
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})

export const getNetworkFeeAction = createAsyncThunk<
  INetworkFeeResponse,
  {
    data: INetworkFeeRequest
    onSuccess?: (response: INetworkFeeResponse) => void
    onError?: (e: any) => void
  }
>('wallet/networkFee', async arg => {
  try {
    const { data: response } = await apiClient.get<INetworkFeeResponse>(
      R.urls.API_WALLET_NETWORK_FEE,
      { params: arg.data },
    )

    arg.onSuccess?.(response)
    return response
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})

export const getWalletAddressAction = createAsyncThunk<
  IWalletResponse,
  {
    data: INetworkFeeRequest
    onSuccess?: (response: IWalletResponse) => void
    onError?: (e: any) => void
  }
>('wallet/address', async arg => {
  try {
    const { data: response } = await apiClient.get<IWalletResponse>(
      R.urls.API_WALLET_ADDRESS,
      { params: arg.data },
    )

    arg.onSuccess?.(response)
    return response
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})

export const postTransactionFeeAction = createAsyncThunk<
  ITransactionFeeResponse,
  {
    data: ITransactionFeeRequest
    onSuccess?: (response: ITransactionFeeResponse) => void
    onError?: (e: any) => void
  }
>('wallet/networkFee', async arg => {
  try {
    const { data: response } = await apiClient.post<ITransactionFeeResponse>(
      R.urls.API_TRANSACTION_FEE,
      arg.data,
    )

    arg.onSuccess?.(response)
    return response
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})

export const getTransactionByIdAction = createAsyncThunk<
  ITransaction,
  {
    transactionId: string
    onSuccess?: (response: ITransaction) => void
    onError?: (e: any) => void
  }
>('wallet/getTransactionById', async arg => {
  try {
    const { data: response } = await apiClient.get<ITransaction>(
      R.urls.API_GET_TRANSACTION_BY_ID,
      { params: arg.transactionId },
    )

    arg.onSuccess?.(response)
    return response
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})

export const clearFeeAction = createAction('wallet/clearFee')
