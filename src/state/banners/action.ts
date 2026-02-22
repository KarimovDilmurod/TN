import { createAsyncThunk } from '@reduxjs/toolkit'
import apiClient from 'api/instance'
import R from 'res'

import { BannerItem } from './types'

export const getBannersAction = createAsyncThunk<
  BannerItem[],
  void,
  { rejectValue: string }
>('banners/get', async (_, { rejectWithValue }) => {
  try {
    const response = await apiClient.get<BannerItem[]>(R.urls.API_BANNERS)
    return response.data
  } catch (e: any) {
    return rejectWithValue(
      e.response?.data?.errorMessage || 'Something went wrong',
    )
  }
})
