import { IUser } from 'types/data'

export type UserState = {
  user: IUser | null
  loginLoading?: boolean
  getUserLoading?: boolean

  passcode: string | null

  accessToken: string | null
  refreshToken: string | null

  mfaCode: string | null
  qrCode: string | null
  getMfaLoading: boolean
  checkMfaLoading: boolean

  isCheckedAuthenticator: boolean
  authCodeLoading: boolean
  refreshTokenLoading: boolean
  createPasswordLoading: boolean
}
