import { combineReducers, configureStore } from '@reduxjs/toolkit'
import Reactotron from 'reactotron'
import { persistStore } from 'redux-persist'
import { assetsDetailReducer } from 'state/assetsDetail/slice.ts'
import { userReducer } from 'state/user/slice'

import { assetsReducer } from './assets/slice'
import { bannersReducer } from './banners/slice'
import { categoryReducer } from './category/slice'
import compareReducer from './compare/slice'
import { exchangeReducer } from './exchange/slice'
import { productReducer } from './product/slice'
import { transactionHistoryReducer } from './transactionHistory/slice'
import { walletReducer } from './wallet/slice'

const combinedReducer = combineReducers({
  user: userReducer,
  exchange: exchangeReducer,
  assets: assetsReducer,
  transactionHistory: transactionHistoryReducer,
  assetsDetail: assetsDetailReducer,
  wallets: walletReducer,
  compare: compareReducer,
  product: productReducer,
  banners: bannersReducer,
  category: categoryReducer,
})

// const rootReducer: typeof combinedReducer = (
//   state: any,
//   action: PayloadAction,
// ) => {
//
//   return combinedReducer(state, action)
// }

const setupStore = () => {
  return configureStore({
    reducer: combinedReducer,
    enhancers: getDefaultEnhancers => {
      const reactotronEnhancer = __DEV__ ? [Reactotron.createEnhancer!()] : []
      return getDefaultEnhancers().concat(reactotronEnhancer)
    },
  })
}

const store = setupStore()

const persistor = persistStore(store)

export { persistor, store }

export type RootState = ReturnType<typeof combinedReducer>
export type AppStore = ReturnType<typeof setupStore>
export type AppDispatch = AppStore['dispatch']
