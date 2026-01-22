import {
  INetworkFeeResponse,
  ISendReceiveRespose,
  ITransaction,
  ITransactionFeeResponse,
  IWalletResponse,
} from 'types/data'

export type WalletState = {
  walletData: ISendReceiveRespose | null
  networkFee: INetworkFeeResponse | null
  transactionFee: ITransactionFeeResponse | null
  walletAddress: IWalletResponse | null
  networkLoading: boolean
  transactionLoading: boolean
  addressLoading: boolean
  loading?: boolean
  transaction: ITransaction | null
}
