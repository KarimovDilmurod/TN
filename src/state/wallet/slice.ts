import AsyncStorage from '@react-native-async-storage/async-storage'
import { createSlice } from '@reduxjs/toolkit'
import { PersistConfig, persistReducer } from 'redux-persist'

import {
  clearFeeAction,
  // getNetworkFeeAction,
  getTransactionByIdAction,
  getWalletAddressAction,
  postTransactionFeeAction,
  walletReceiveAction,
  walletSendAction,
} from './actions'
import { WalletState } from './types'

export const initialStateWallet: WalletState = {
  loading: false,
  walletData: null,
  networkFee: null,
  walletAddress: null,
  networkLoading: false,
  addressLoading: false,
  transactionFee: null,
  transactionLoading: false,
  transaction: null,
}

const walletSlice = createSlice({
  name: 'wallet',
  initialState: initialStateWallet,
  reducers: {},
  extraReducers: builder => {
    // builder
    //   .addCase(getNetworkFeeAction.pending, state => {
    //     state.networkLoading = true
    //   })
    //   .addCase(getNetworkFeeAction.fulfilled, (state, action) => {
    //     state.networkFee = action.payload
    //     state.networkLoading = false
    //   })
    //   .addCase(getNetworkFeeAction.rejected, state => {
    //     state.networkLoading = false
    //   })

    builder
      .addCase(walletReceiveAction.pending, state => {
        state.loading = true
      })
      .addCase(walletReceiveAction.fulfilled, (state, action) => {
        state.walletData = action.payload
        state.loading = false
      })
      .addCase(walletReceiveAction.rejected, state => {
        state.loading = false
      })

    builder
      .addCase(walletSendAction.pending, state => {
        state.loading = true
      })
      .addCase(walletSendAction.fulfilled, (state, action) => {
        state.walletData = action.payload
        state.loading = false
      })
      .addCase(walletSendAction.rejected, state => {
        state.loading = false
      })

    builder
      .addCase(getWalletAddressAction.pending, state => {
        state.addressLoading = true
      })
      .addCase(getWalletAddressAction.fulfilled, (state, action) => {
        state.walletAddress = action.payload
        state.addressLoading = false
      })
      .addCase(getWalletAddressAction.rejected, state => {
        state.addressLoading = false
      })

    builder
      .addCase(postTransactionFeeAction.pending, state => {
        state.transactionLoading = true
      })
      .addCase(postTransactionFeeAction.fulfilled, (state, action) => {
        state.transactionFee = action.payload
        state.transactionLoading = false
      })
      .addCase(postTransactionFeeAction.rejected, state => {
        state.transactionLoading = false
      })

    builder
      .addCase(getTransactionByIdAction.pending, state => {
        state.transactionLoading = true
      })
      .addCase(getTransactionByIdAction.fulfilled, (state, action) => {
        state.transaction = action.payload
        state.transactionLoading = false
      })
      .addCase(getTransactionByIdAction.rejected, state => {
        state.transactionLoading = false
      })

    builder.addCase(clearFeeAction, state => {
      state.transactionFee = null
    })
  },
})

const persistConfig: PersistConfig<WalletState> = {
  key: 'wallet',
  storage: AsyncStorage,
  whitelist: [''],
}

export const walletReducer = persistReducer(persistConfig, walletSlice.reducer)
export const walletActions = walletSlice.actions
