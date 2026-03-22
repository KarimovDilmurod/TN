import { ProductCategory } from 'state/product/types'

export type CategoryListResponse = {
  count: number
  results: ProductCategory[]
}

export type CategoryState = {
  loading: boolean
  count: number
  categories: ProductCategory[]
}
