import R from 'res'

export type TNavigationParams = {
  // Main Tab Navigator
  [R.routes.TAB_HOME]: undefined
  [R.routes.TAB_SEARCH]: undefined
  [R.routes.TAB_COMPARE]: undefined
  [R.routes.TAB_PROFILE]: undefined
  
  // Other screens
  [R.routes.HOME_SCREEN]: undefined
  [R.routes.PRODUCT_DETAIL]: {
    product: {
      id: number
      title: string
      price: string
      oldPrice?: string
      discount?: string
      onSale: boolean
      image: string
      images?: string[]
    }
  }
}
