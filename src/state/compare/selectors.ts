import { createSelector } from '@reduxjs/toolkit'
import { RootState } from 'state'

const selectCompareState = (state: RootState) => state.compare

export const getSelectedProducts = createSelector(
  selectCompareState,
  state => state.selectedProducts,
)

export const getSelectedProductsCount = createSelector(
  selectCompareState,
  state => state.selectedProducts.length,
)

export const isProductSelected = (productId: number) =>
  createSelector(selectCompareState, state =>
    state.selectedProducts.some(p => p.id === productId),
  )
