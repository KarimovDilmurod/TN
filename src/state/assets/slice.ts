import AsyncStorage from '@react-native-async-storage/async-storage'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { PersistConfig, persistReducer } from 'redux-persist'
import { Asset, GetAssetListResponse } from 'types/data'

import { getAssetListAction } from './action'
import { AssetsState } from './types'

export const initialStateAssets: AssetsState = {
  getAssetLoading: false,
  assetsData: [],
  selectedAssetItem: null,
}

const assetsSlice = createSlice({
  name: 'assets',
  initialState: initialStateAssets,
  reducers: {
    setSelectedAsset: (state, action: PayloadAction<Asset | null>) => {
      state.selectedAssetItem = action.payload
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getAssetListAction.pending, state => {
        state.getAssetLoading = true
      })
      .addCase(
        getAssetListAction.fulfilled,
        (state, action: PayloadAction<GetAssetListResponse>) => {
          state.assetsData = action.payload.assets
          state.getAssetLoading = false
        },
      )
      .addCase(getAssetListAction.rejected, state => {
        state.getAssetLoading = false
      })
  },
})

const persistConfig: PersistConfig<AssetsState> = {
  key: 'assets',
  storage: AsyncStorage,
  whitelist: ['assetsData'],
}

export const assetsReducer = persistReducer(persistConfig, assetsSlice.reducer)
export const assetsActions = assetsSlice.actions
