import { createSlice, PayloadAction } from '@reduxjs/toolkit'

import { TCompareState, TProduct } from './types'

const initialState: TCompareState = {
  selectedProducts: [],
}

const compareSlice = createSlice({
  name: 'compare',
  initialState,
  reducers: {
    addProductToCompare: (state, action: PayloadAction<TProduct>) => {
      if (state.selectedProducts.length < 2) {
        const exists = state.selectedProducts.find(
          p => p.id === action.payload.id,
        )
        if (!exists) {
          state.selectedProducts.push(action.payload)
        }
      }
    },
    removeProductFromCompare: (state, action: PayloadAction<number>) => {
      state.selectedProducts = state.selectedProducts.filter(
        p => p.id !== action.payload,
      )
    },
    clearCompare: state => {
      state.selectedProducts = []
    },
  },
})

export const { addProductToCompare, removeProductFromCompare, clearCompare } =
  compareSlice.actions
export default compareSlice.reducer
