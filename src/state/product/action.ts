import { createAsyncThunk } from '@reduxjs/toolkit'
import apiClient from 'api/instance'
import R from 'res'

import { ProductItem } from './types'

type ProductListResponse = {
  count: number
  results: ProductItem[]
}

export const getProductListAction = createAsyncThunk<
  ProductListResponse,
  { page?: number; category?: number; append?: boolean } | void,
  { rejectValue: string }
>('product/getList', async (arg, { rejectWithValue }) => {
  try {
    const response = await apiClient.get<ProductListResponse>(
      R.urls.API_PRODUCTS,
      {
        params: {
          page: arg?.page ?? 1,
          category: arg?.category,
        },
      },
    )
    return response.data
  } catch (e: any) {
    return rejectWithValue(
      e.response?.data?.errorMessage || 'Something went wrong',
    )
  }
})

export const searchProductsAction = createAsyncThunk<
  ProductListResponse,
  { search: string; page?: number; category?: number },
  { rejectValue: string }
>('product/search', async (arg, { rejectWithValue }) => {
  try {
    const response = await apiClient.get<ProductListResponse>(
      R.urls.API_PRODUCTS,
      { params: { search: arg.search, page: arg.page ?? 1, category: arg.category } },
    )
    return response.data
  } catch (e: any) {
    return rejectWithValue(
      e.response?.data?.errorMessage || 'Something went wrong',
    )
  }
})

export const getProductDetailAction = createAsyncThunk<
  ProductItem,
  number,
  { rejectValue: string }
>('product/getDetail', async (id, { rejectWithValue }) => {
  try {
    const response = await apiClient.get<ProductItem>(
      `${R.urls.API_PRODUCTS}/${id}`,
    )
    return response.data
  } catch (e: any) {
    return rejectWithValue(
      e.response?.data?.errorMessage || 'Something went wrong',
    )
  }
})
