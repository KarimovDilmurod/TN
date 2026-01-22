import { createAsyncThunk } from '@reduxjs/toolkit'
import apiClient from 'api/instance'
import R from 'res'
import { GetAssetListResponse } from 'types/data'

export const getAssetListAction = createAsyncThunk<
  GetAssetListResponse,
  void,
  { rejectValue: string }
>('assetList/get', async (_, { rejectWithValue }) => {
  try {
    const response = await apiClient.get<GetAssetListResponse>(
      R.urls.API_EXCHANGE_ASSET_LIST,
    )
    return response.data
  } catch (e: any) {
    return rejectWithValue(
      e.response?.data?.errorMessage || 'Something went wrong',
    )
  }
})
