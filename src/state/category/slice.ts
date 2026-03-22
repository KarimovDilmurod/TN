import { createSlice } from '@reduxjs/toolkit'

import { getCategoryListAction } from './action'
import { CategoryState } from './types'

const initialState: CategoryState = {
  loading: false,
  count: 0,
  categories: [],
}

const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getCategoryListAction.pending, state => {
        state.loading = true
      })
      .addCase(getCategoryListAction.fulfilled, (state, action) => {
        state.categories = action.payload.results
        state.count = action.payload.count
        state.loading = false
      })
      .addCase(getCategoryListAction.rejected, state => {
        state.loading = false
      })
  },
})

export const categoryReducer = categorySlice.reducer
