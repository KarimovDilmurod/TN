import { createSlice } from '@reduxjs/toolkit'

import {
  getProductDetailAction,
  getProductListAction,
  searchProductsAction,
} from './action'
import { ProductState } from './types'

const initialState: ProductState = {
  loading: false,
  loadingMore: false,
  products: [],
  count: 0,
  page: 1,
  hasMore: true,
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
    resetProductsPagination: state => {
      state.products = []
      state.count = 0
      state.page = 1
      state.hasMore = true
      state.loading = false
      state.loadingMore = false
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getProductListAction.pending, (state, action) => {
        const isAppend = Boolean(action.meta.arg?.append)
        if (isAppend) {
          state.loadingMore = true
        } else {
          state.loading = true
        }
      })
      .addCase(getProductListAction.fulfilled, (state, action) => {
        const isAppend = Boolean(action.meta.arg?.append)
        const requestedPage = action.meta.arg?.page ?? 1

        state.products = isAppend
          ? [...state.products, ...action.payload.results]
          : action.payload.results
        state.count = action.payload.count
        state.page = requestedPage
        state.hasMore = state.products.length < state.count
        state.loading = false
        state.loadingMore = false
      })
      .addCase(getProductListAction.rejected, state => {
        state.loading = false
        state.loadingMore = false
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
