import AsyncStorage from '@react-native-async-storage/async-storage'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { PersistConfig, persistReducer } from 'redux-persist'
import { ExchangeState } from 'state/exchange/types'
import { ExchangeResponse, IPairPricesResponse } from 'types/data'

import {
  exchangeBuyAction,
  exchangeSellAction,
  exchangeSwapAction,
  getPairPricesAction,
  postPaymentsAction,
} from './actions'

export const initialStateExchange: ExchangeState = {
  loading: false,
  exchangeData: {
    errorMessage: null,
    detailedInfo: {
      transactionId: null,
      baseAsset: undefined,
      quoteAsset: undefined,
      direction: null,
      orderType: null,
      status: null,
      reason: null,
      volumeOrdered: null,
      volumeExecuted: null,
      price: null,
      cost: null,
      fee: null,
      exchangeRate: null,
      updated: null,
      opened: null,
      closed: null,
    },
  },
  pairPricesData: null,
  paymentsLoading: false,
}

const exchangeSlice = createSlice({
  name: 'exchange',
  initialState: initialStateExchange,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(exchangeSwapAction.pending, state => {
        state.loading = true
      })
      .addCase(
        exchangeSwapAction.fulfilled,
        (state, action: PayloadAction<ExchangeResponse>) => {
          state.loading = false
          state.exchangeData = action.payload
        },
      )
      .addCase(exchangeSwapAction.rejected, state => {
        state.loading = false
      })

    builder
      .addCase(exchangeBuyAction.pending, state => {
        state.loading = true
      })
      .addCase(
        exchangeBuyAction.fulfilled,
        (state, action: PayloadAction<ExchangeResponse>) => {
          state.loading = false
          state.exchangeData = action.payload
        },
      )
      .addCase(exchangeBuyAction.rejected, state => {
        state.loading = false
      })

    builder
      .addCase(exchangeSellAction.pending, state => {
        state.loading = true
      })
      .addCase(
        exchangeSellAction.fulfilled,
        (state, action: PayloadAction<ExchangeResponse>) => {
          state.loading = false
          state.exchangeData = action.payload
        },
      )
      .addCase(exchangeSellAction.rejected, state => {
        state.loading = false
      })

    builder
      .addCase(getPairPricesAction.pending, state => {
        state.loading = true
      })
      .addCase(
        getPairPricesAction.fulfilled,
        (state, action: PayloadAction<IPairPricesResponse | null>) => {
          state.loading = false
          state.pairPricesData = action.payload
        },
      )
      .addCase(getPairPricesAction.rejected, state => {
        state.loading = false
      })

    builder
      .addCase(postPaymentsAction.pending, state => {
        state.paymentsLoading = true
      })
      .addCase(postPaymentsAction.fulfilled, state => {
        state.paymentsLoading = false
      })
      .addCase(postPaymentsAction.rejected, state => {
        state.paymentsLoading = false
      })
  },
})

const persistConfig: PersistConfig<ExchangeState> = {
  key: 'exchange',
  storage: AsyncStorage,
  whitelist: [''],
}

export const exchangeReducer = persistReducer(
  persistConfig,
  exchangeSlice.reducer,
)
export const exchangeActions = exchangeSlice.actions
