import R from 'res'
import CompareDetailScreen from 'screens/Compare/CompareDetailScreen'
import HomeScreen from 'screens/Home'
import ProductDetailScreen from 'screens/ProductDetail/ProductDetailScreen'
import { TNavigationParams } from 'types/navigation'

type SCREEN_TYPE = Record<string, any> & {
  name: keyof TNavigationParams
  title?: string
  hideHeader?: boolean
  blockSwipe?: boolean
  headerStyle?: string
  isLogin?: boolean
}

const ROUTES_SCREENS: SCREEN_TYPE[] = [
  // Faqat kerakli screenlar qoldirildi
  {
    name: R.routes.HOME_SCREEN,
    component: HomeScreen,
    title: ' ',
    hideHeader: true,
    blockSwipe: false,
  },
  {
    name: R.routes.PRODUCT_DETAIL,
    component: ProductDetailScreen,
    title: 'Детали товара',
    hideHeader: true,
    blockSwipe: false,
  },
  {
    name: R.routes.COMPARE_DETAIL,
    component: CompareDetailScreen,
    title: 'Сравнение товаров',
    hideHeader: true,
    blockSwipe: false,
  },
]

export default ROUTES_SCREENS
