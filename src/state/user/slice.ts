import AsyncStorage from '@react-native-async-storage/async-storage'
import { createSlice } from '@reduxjs/toolkit'
import { PersistConfig, persistReducer } from 'redux-persist'
import { UserState } from 'state/user/types'

import {
  checkMfaCodeAction,
  createPasswordAction,
  getMfaCodeAction,
  getUserAction,
  loginAction,
  loginAuthCodeAction,
  refreshTokenAction,
  setPasscodeAction,
  setRefreshTokenAction,
  signOutUserAction,
} from './actions'

export const initialStateUser: UserState = {
  user: null,
  loginLoading: false,
  getUserLoading: false,

  passcode: null,

  accessToken: null,
  refreshToken: null,

  mfaCode: null,
  qrCode: null,
  getMfaLoading: false,
  checkMfaLoading: false,

  isCheckedAuthenticator: false,
  authCodeLoading: false,
  refreshTokenLoading: false,
  createPasswordLoading: false,
}

const userSlice = createSlice({
  name: 'user',
  initialState: initialStateUser,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(signOutUserAction, state => {
      state.accessToken = null
      state.refreshToken = null
      state.user = null
      state.isCheckedAuthenticator = false
      state.passcode = null
      state.mfaCode = null
      state.qrCode = null
    })

    builder.addCase(setRefreshTokenAction, (state, action) => {
      state.accessToken = action.payload.accessToken
      state.refreshToken = action.payload.refreshToken
    })

    builder.addCase(setPasscodeAction, (state, action) => {
      state.passcode = action.payload
    })

    builder
      .addCase(loginAction.pending, state => {
        state.loginLoading = true
      })
      .addCase(loginAction.fulfilled, (state, action) => {
        state.accessToken = action.payload.tokens.accessToken
        state.refreshToken = action.payload.tokens.refreshToken
        state.user = action.payload.user
        state.loginLoading = false
      })
      .addCase(loginAction.rejected, state => {
        state.loginLoading = false
      })

    builder
      .addCase(createPasswordAction.pending, state => {
        state.createPasswordLoading = true
      })
      .addCase(createPasswordAction.fulfilled, state => {
        state.createPasswordLoading = false
        if (state.user) {
          state.user = { ...state.user, hasPassword: true }
        }
      })
      .addCase(createPasswordAction.rejected, state => {
        state.createPasswordLoading = false
      })

    builder
      .addCase(getUserAction.pending, state => {
        state.getUserLoading = true
      })
      .addCase(getUserAction.fulfilled, (state, action) => {
        state.user = action.payload
        state.getUserLoading = false
      })
      .addCase(getUserAction.rejected, state => {
        state.getUserLoading = false
      })

    builder
      .addCase(refreshTokenAction.pending, state => {
        state.refreshTokenLoading = true
      })
      .addCase(refreshTokenAction.fulfilled, (state, action) => {
        state.refreshToken = action.payload?.refreshToken
        state.accessToken = action.payload?.accessToken
        state.refreshTokenLoading = false
      })
      .addCase(refreshTokenAction.rejected, state => {
        state.refreshTokenLoading = false
      })

    builder
      .addCase(getMfaCodeAction.pending, state => {
        state.getMfaLoading = true
      })
      .addCase(getMfaCodeAction.fulfilled, (state, action) => {
        state.qrCode = action.payload.qrCode
        state.mfaCode = action.payload.mfaCode
        state.getMfaLoading = false
      })
      .addCase(getMfaCodeAction.rejected, state => {
        state.getMfaLoading = false
      })

    builder
      .addCase(checkMfaCodeAction.pending, state => {
        state.checkMfaLoading = true
      })
      .addCase(checkMfaCodeAction.fulfilled, (state, action) => {
        state.checkMfaLoading = false
        state.accessToken = action.payload.accessToken
        state.refreshToken = action.payload.refreshToken
        state.isCheckedAuthenticator = true
      })
      .addCase(checkMfaCodeAction.rejected, state => {
        state.checkMfaLoading = false
      })

    builder
      .addCase(loginAuthCodeAction.pending, state => {
        state.authCodeLoading = true
      })
      .addCase(loginAuthCodeAction.fulfilled, (state, action) => {
        state.accessToken = action.payload.tokens.accessToken
        state.refreshToken = action.payload.tokens.refreshToken
        state.user = action.payload.user
        state.authCodeLoading = false
      })
      .addCase(loginAuthCodeAction.rejected, state => {
        state.authCodeLoading = false
      })
  },
})

const persistConfig: PersistConfig<UserState> = {
  key: 'user',
  storage: AsyncStorage,
  whitelist: [
    'user',
    'accessToken',
    'refreshToken',
    'isCheckedAuthenticator',
    'passcode',
  ],
}

export const userReducer = persistReducer(persistConfig, userSlice.reducer)
