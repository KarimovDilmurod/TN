import AsyncStorage from '@react-native-async-storage/async-storage'
import { createSlice } from '@reduxjs/toolkit'
import { PersistConfig, persistReducer } from 'redux-persist'

import { getAssetDetailChartAction } from './action'
import { AssetDetailState } from './types'

export const initialStateAssets: AssetDetailState = {
  chartList: {},
  getChartLoading: false,
}

const assetsDetailSlice = createSlice({
  name: 'assetsDetail',
  initialState: initialStateAssets,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getAssetDetailChartAction.pending, state => {
        state.getChartLoading = true
      })
      .addCase(getAssetDetailChartAction.fulfilled, (state, action) => {
        state.chartList = {
          ...state.chartList,
          [action.meta.arg.params.pair]: {
            ...(state.chartList[action.meta.arg.params.pair] || {}),
            [action.meta.arg.params.interval]: action.payload,
          },
        }
        state.getChartLoading = false
      })
      .addCase(getAssetDetailChartAction.rejected, state => {
        state.getChartLoading = false
      })
  },
})

const persistConfig: PersistConfig<AssetDetailState> = {
  key: 'assetsDetail',
  storage: AsyncStorage,
  whitelist: ['chartList'],
}

export const assetsDetailReducer = persistReducer(
  persistConfig,
  assetsDetailSlice.reducer,
)
