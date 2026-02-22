import { createSlice } from '@reduxjs/toolkit'

import { getBannersAction } from './action'
import { BannersState } from './types'

const initialState: BannersState = {
  loading: false,
  banners: [],
}

const bannersSlice = createSlice({
  name: 'banners',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getBannersAction.pending, state => {
        state.loading = true
      })
      .addCase(getBannersAction.fulfilled, (state, action) => {
        state.banners = action.payload
        state.loading = false
      })
      .addCase(getBannersAction.rejected, state => {
        state.loading = false
      })
  },
})

export const bannersReducer = bannersSlice.reducer
