import { createSlice } from '@reduxjs/toolkit'

import {
  getProductDetailAction,
  getProductListAction,
  searchProductsAction,
} from './action'
import { ProductState } from './types'

const initialState: ProductState = {
  loading: false,
  products: [],
  detailLoading: false,
  selectedProduct: null,
  searchLoading: false,
  searchResults: [],
}

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    clearSelectedProduct: state => {
      state.selectedProduct = null
    },
    clearSearchResults: state => {
      state.searchResults = []
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getProductListAction.pending, state => {
        state.loading = true
      })
      .addCase(getProductListAction.fulfilled, (state, action) => {
        state.products = action.payload.results
        state.loading = false
      })
      .addCase(getProductListAction.rejected, state => {
        state.loading = false
      })
      .addCase(searchProductsAction.pending, state => {
        state.searchLoading = true
      })
      .addCase(searchProductsAction.fulfilled, (state, action) => {
        state.searchResults = action.payload.results
        state.searchLoading = false
      })
      .addCase(searchProductsAction.rejected, state => {
        state.searchLoading = false
      })
      .addCase(getProductDetailAction.pending, state => {
        state.detailLoading = true
      })
      .addCase(getProductDetailAction.fulfilled, (state, action) => {
        state.selectedProduct = action.payload
        state.detailLoading = false
      })
      .addCase(getProductDetailAction.rejected, state => {
        state.detailLoading = false
      })
  },
})

export const productActions = productSlice.actions
export const productReducer = productSlice.reducer
