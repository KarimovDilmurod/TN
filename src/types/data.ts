import { DocumentPickerResponse } from 'react-native-document-picker'

export interface IUserRequest {
  email?: string
  password: string
  applicationDeviceId?: string
  devicePlatform?: string
  name?: string
  os?: string
  model?: string
}

export interface IUser {
  id: string
  firstName: string
  lastName: string
  username: string
  email: string
  hasPassword: boolean
  mfaConfirmed: boolean
  accountBalance: {
    fiat: number
    crypto: { [key: string]: number }
  }
  platformFee: number

  kycStatus: 'not_initiated'
  emailNotify: null
  avatarUrl: null
  companyAddress: string
  companyName: string
}

interface ITokens {
  accessToken: string | null
  refreshToken: string | null
}

export interface ILogin {
  tokens: ITokens
  user: IUser
}

export interface ICreatePasswordRequest {
  password: string
}

export interface IBuyParams {
  asset: string
  fiatVolume: number
}

export interface ISellParams {
  asset: string
  assetVolume: number
}

export interface ExchangeSwapParams {
  assetFrom: string
  volumeFrom: number
  assetTo: string
}

export interface IExchangeSwapResponse {
  errorMessage: string
  transactionId: string
  orderMessage: string
}

export interface IAssetListParams {
  userUuid: string
}

export interface GetAssetListResponse {
  errorMessage: string
  assets: Asset[]
}

export interface Asset {
  asset: string
  name: string
  allowedPairs: string[]
  minLimits: { [key: string]: number }
  exchangeFeeRates: ExchangeFeeRate[]
}

export interface ExchangeFeeRate {
  pair: string
  rates: Rate[]
}

export interface Rate {
  additionalProp1: number
  additionalProp2: number
  additionalProp3: number
}

export interface ITransactionHistoryParams {
  asset: string | null
  dateFrom: string | null
  dateTo: string | null
  page: number
  pageSize: number
  sort?: string
}

export interface TransactionDetails {
  transactionId: string | null
  baseAsset: string | null
  quoteAsset: string | null
}

export interface IDetailInfo {
  transactionId: string
  baseAsset?: string
  quoteAsset?: string
  direction: string | null
  orderType: string | null
  status: string | null
  reason: string | null
  volumeOrdered: string | null
  volumeExecuted: string | null
  price: string | null
  cost: string | null
  fee: string | null
  exchangeRate: string | null
  updated: string | null
  opened: string | null
  closed: string | null
}

export interface ExchangeResponse {
  errorMessage: string | null
  detailedInfo: IDetailInfo | null
}

export interface IRefreshToken {
  type: string
  accessToken: string
  refreshToken: string
}

export interface TransactionHistoryResponse {
  totalElements: number
  totalPages: number
  sort: {
    sorted: boolean
    unsorted: boolean
    empty: boolean
  }
  first: boolean
  last: boolean
  number: number
  pageable: {
    page: number
    size: number
    sort: string[]
  }
  numberOfElements: number
  size: number
  empty: boolean
  content: ExchangesData[]
}

export interface ExchangesData {
  transactionId: string
  baseAsset: string
  quoteAsset: string
  direction: string
  orderType: string
  status: string
  reason: string
  volumeOrdered: number
  volumeExecuted: number
  volumeExecMode: string
  cost: number
  exchangeRate: number
  exchangeFee: number
  exchangeFeeCurrency: string
  platformFee: number
  platformFeeCurrency: string
  updated: string
  opened: string
  closed: string
  swap: boolean
}

interface IPairPriceItems {
  tickerName: string
  updatedDate: string
  askPrice: string
  bidPrice: string
}

export interface IPairPricesResponse {
  pairPrices: IPairPriceItems[]
}

export interface IVerifyMfaCode {
  applicationDeviceId: string
  email: string
  code: string
}

export interface IMfaCode {
  qrCode: string
  mfaCode: string
}

export interface IVerifyCodeParams {
  code: string
  applicationDeviceId?: string
  devicePlatform?: string
  name?: string
  os?: string
  model?: string
}

export interface IPostPaymentsResponse {
  id: string
}

export interface IPostPaymentsParams {
  amount: number
  type: string
}

export interface IChart {
  value: number
  dataPointText: string
}

export interface ISendRequest {
  amount: number
  address: string
  asset: string
  network: string
  documents: DocumentPickerResponse[]
}

export interface IReceiveDocumentRequest {
  asset: string
  network: string
  documents: DocumentPickerResponse[]
}

export interface ISendReceiveRespose {}

export interface IReceiveRequest {
  asset: string
  assetVolume?: number
  destinationAddress?: string
  destinationNetwork?: string
}

export interface INetworkFeeResponse {
  asset: string
  network: string
  low: number
  medium: number
  high: number
}

export interface ITransactionResponse {
  id: string
  fireblocksId: string
  operation: string
  amount: number
  amountCurrency: string
  sourceAddress: string
  sourceNetwork: string
  destinationAddress: string
  destinationNetwork: string
  status: string
  note: string
  errorMessage: string
  networkFee: number
  networkFeeCurrency: string
  fireblocksFee: number
  fireblocksFeeCurrency: string
  transactionHash: string
  userId: string
  createdAt: string
  updatedAt: string
}

export interface IWalletResponse {
  asset: string
  addresses: [
    {
      address: string
      network: string
    },
  ]
}

export interface INetworkFeeRequest {
  assetId: string
}

export interface ITransactionFeeRequest {
  asset: string
  amount: number
}

export interface ITransactionFeeResponse {
  asset: string
  fee: number
}

export interface ITransaction {
  id: string
  fireblocksId: string
  amount: number
  amountCurrency: string
  sourceAddress: string
  sourceNetwork: string
  destinationAddress: string
  destinationNetwork: string
  status: string
  note: string
  errorMessage: string
  networkFee: number
  fireblocksFee: number
  feeCurrency: string
  transactionHash: string
  userId: string
  createdAt: string
  updatedAt: string
}

export interface ITransferList {
  totalElements: number
  totalPages: number
  sort: {
    sorted: boolean
    unsorted: boolean
    empty: boolean
  }
  first: boolean
  last: boolean
  number: number
  pageable: {
    page: number
    size: number
    sort: [string]
  }
  numberOfElements: number
  size: number
  empty: boolean
  content: [
    {
      id: string
      userId: string
      fullName: string
      email: string
      externalWallet: string
      amount: number
      asset: string
      operation: string
      network: string
      status: string
      createdAt: string
      updatedAt: string
    },
  ]
}
