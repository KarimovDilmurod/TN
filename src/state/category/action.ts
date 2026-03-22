import { createAsyncThunk } from '@reduxjs/toolkit'
import apiClient from 'api/instance'
import R from 'res'

import { CategoryListResponse } from './types'

export const getCategoryListAction = createAsyncThunk<
  CategoryListResponse,
  { page?: number } | void,
  { rejectValue: string }
>('category/getList', async (arg, { rejectWithValue }) => {
  try {
    const response = await apiClient.get<CategoryListResponse>(
      R.urls.API_CATEGORIES,
      { params: { page: arg?.page ?? 1 } },
    )
    return response.data
  } catch (e: any) {
    return rejectWithValue(
      e.response?.data?.errorMessage || 'Something went wrong',
    )
  }
})
