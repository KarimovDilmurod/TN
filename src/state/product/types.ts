export type ProductItem = {
  id: number
  name: string
  description: string
  category: number
  brand: number
  stock_count: number
  price: string
  image: string
}

export type ProductState = {
  loading: boolean
  products: ProductItem[]
  detailLoading: boolean
  selectedProduct: ProductItem | null
  searchLoading: boolean
  searchResults: ProductItem[]
}
