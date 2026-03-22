import Config from 'react-native-config'

// API list
export const API_BASE_URL = Config.API_BASE_URL

export const API_LOGIN = 'auth/login'
export const API_REFRESH_TOKEN = 'auth/refresh'
export const API_VERIFY_MFA_CODE_AUTH = 'auth/verify-mfa-code'
export const API_CODE_VERIFY = 'auth/code/verify'
export const API_MFA_CODE_GET = 'auth/mfa-code'

export const API_CREATE_PASSWORD = 'auth/create-password'
export const API_CURRENT_USER = 'user/current'

export const API_EXCHANGE_SWAP = 'exchange/swap'
export const API_EXCHANGE_BUY = 'exchange/buy'
export const API_EXCHANGE_SELL = 'exchange/sell'
export const API_EXCHANGE_PAIR_PRICES = 'exchange/pair_prices'

export const API_PAYMENTS = 'payments'

export const API_EXCHANGE_ASSET_LIST = 'exchange/asset_list'
export const API_EXCHANGE_TRANSACTION_HISTORY = 'exchange/orders'
export const API_TRANSACTION_HISTORY_DETAIL = 'exchange/order_info'

export const API_SEND_TRANSACTION = 'transfers/send'
export const API_RECEIVE_TRANSACTION = 'transfers/receive/documents'
export const API_TRANSACTION_FEE = 'transfers/transaction_fee'
export const API_WALLET_ADDRESS = 'wallet/address'
export const API_WALLET_NETWORK_FEE = 'wallet/network_fee'
export const API_GET_TRANSACTION_BY_ID = 'transfers/transaction'
export const API_GET_TRANSACTION_LIST = 'transfers'

export const API_PRODUCTS = 'shop/product'
export const API_CATEGORIES = 'shop/category'
export const API_BANNERS = 'shop/banners'
