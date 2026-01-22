import AsyncStorage from '@react-native-async-storage/async-storage'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { PersistConfig, persistReducer } from 'redux-persist'
import { TransactionHistoryResponse } from 'types/data'

import {
  getHistoryByAsset,
  getTransactionHistoryDetailAction,
  transactionHistoryAction,
} from './actions'
import { HistoryState } from './types'

export const initialStateHistory: HistoryState = {
  getHistoryLoading: false,
  historyData: [],
  assetHistoryData: [],

  getTransactionHistoryDetailLoading: false,
}

const transactionHistorySlice = createSlice({
  name: 'transactionHistory',
  initialState: initialStateHistory,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(transactionHistoryAction.pending, state => {
        state.getHistoryLoading = true
      })
      .addCase(
        transactionHistoryAction.fulfilled,
        (state, action: PayloadAction<TransactionHistoryResponse>) => {
          state.historyData = action.payload.content
          state.getHistoryLoading = false
        },
      )
      .addCase(transactionHistoryAction.rejected, state => {
        state.getHistoryLoading = false
      })

    builder
      .addCase(getHistoryByAsset.pending, state => {
        state.getHistoryLoading = true
      })
      .addCase(
        getHistoryByAsset.fulfilled,
        (state, action: PayloadAction<TransactionHistoryResponse>) => {
          state.assetHistoryData = action.payload.content
          state.getHistoryLoading = false
        },
      )
      .addCase(getHistoryByAsset.rejected, state => {
        state.getHistoryLoading = false
      })

    builder
      .addCase(getTransactionHistoryDetailAction.pending, state => {
        state.getTransactionHistoryDetailLoading = true
      })
      .addCase(getTransactionHistoryDetailAction.fulfilled, (state, action) => {
        if (state.historyData) {
          state.historyData = state.historyData.map(item => {
            if (item.transactionId === action.payload.transactionId) {
              return action.payload
            }
            return item
          })
        }
        state.getTransactionHistoryDetailLoading = false
      })
      .addCase(getTransactionHistoryDetailAction.rejected, state => {
        state.getTransactionHistoryDetailLoading = false
      })
  },
})

const persistConfig: PersistConfig<HistoryState> = {
  key: 'transactionHistory',
  storage: AsyncStorage,
  whitelist: ['assetHistoryData', 'historyData'],
}

export const transactionHistoryReducer = persistReducer(
  persistConfig,
  transactionHistorySlice.reducer,
)
export const transactionHistoryReducerActions = transactionHistorySlice.actions
