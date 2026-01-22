import { createAction, createAsyncThunk } from '@reduxjs/toolkit'
import apiClient from 'api/instance'
import R from 'res'
import { API_REFRESH_TOKEN } from 'res/urls'
import {
  ICreatePasswordRequest,
  ILogin,
  IMfaCode,
  IRefreshToken,
  IUser,
  IUserRequest,
  IVerifyCodeParams,
  IVerifyMfaCode,
} from 'types/data'

export const signOutUserAction = createAction('user/signOut')
export const setRefreshTokenAction = createAction<IRefreshToken>(
  'user/setRefreshToken',
)
export const setPasscodeAction = createAction<string>('user/setPasscode')

export const loginAction = createAsyncThunk<
  ILogin,
  {
    data: IUserRequest
    onSuccess?: (response: ILogin) => void
    onError?: (e: any) => void
  }
>('user/login', async arg => {
  try {
    const { data: response } = await apiClient.post<ILogin>(
      R.urls.API_LOGIN,
      arg.data,
    )

    arg.onSuccess?.(response)
    return response
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})

export const createPasswordAction = createAsyncThunk<
  null,
  {
    data: ICreatePasswordRequest
    onSuccess?: () => void
    onError?: (e: any) => void
  }
>('user/createPassword', async (arg, thunkAPI) => {
  try {
    await apiClient.post<{ results: number }>(
      R.urls.API_CREATE_PASSWORD,
      arg.data,
    )

    arg.onSuccess?.()
    await thunkAPI.dispatch(getUserAction())
    return null
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})

export const getUserAction = createAsyncThunk<
  IUser,
  | {
      onSuccess?: (response: IUser) => void
      onError?: (e: any) => void
    }
  | undefined
>('user/getCurrentUser', async arg => {
  try {
    const { data: response } = await apiClient.get<IUser>(
      R.urls.API_CURRENT_USER,
    )

    arg?.onSuccess?.(response)
    return response
  } catch (e: any) {
    arg?.onError?.(e.response)
    throw e
  }
})

export const refreshTokenAction = createAsyncThunk<IRefreshToken>(
  'user/refreshToken',
  async (_, thunkAPI) => {
    try {
      // @ts-ignore
      const refreshToken = thunkAPI.getState()?.user?.refreshToken

      if (!refreshToken) {
        throw 'Refresh token is empty'
      }

      const { data: response } = await apiClient.post<IRefreshToken>(
        API_REFRESH_TOKEN,
        {
          refreshToken: refreshToken,
        },
      )

      return response
    } catch (e) {
      throw e
    }
  },
)

export const checkMfaCodeAction = createAsyncThunk<
  IRefreshToken,
  {
    data: IVerifyMfaCode
    onSuccess?: (response: IRefreshToken) => void
    onError?: (e: any) => void
  }
>('user/verifyMfaCode', async arg => {
  try {
    const { data: response } = await apiClient.post<IRefreshToken>(
      R.urls.API_VERIFY_MFA_CODE_AUTH,
      arg.data,
    )

    arg.onSuccess?.(response)
    return response
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})

export const getMfaCodeAction = createAsyncThunk<IMfaCode>(
  'user/getMfaCode',
  async () => {
    try {
      const { data: response } = await apiClient.get<IMfaCode>(
        R.urls.API_MFA_CODE_GET,
      )

      return response
    } catch (e: any) {
      throw e
    }
  },
)

export const loginAuthCodeAction = createAsyncThunk<
  ILogin,
  {
    data: IVerifyCodeParams
    onSuccess?: (response: ILogin) => void
    onError?: (e: any) => void
  }
>('user/loginAuthCode', async arg => {
  try {
    const { data: response } = await apiClient.post<ILogin>(
      R.urls.API_CODE_VERIFY,
      arg.data,
    )

    arg.onSuccess?.(response)
    return response
  } catch (e: any) {
    arg.onError?.(e.response)
    throw e
  }
})
