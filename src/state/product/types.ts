export type ProductBrand = {
  id: number
  name: string
  color: string
  logo: string
}

export type ProductCategory = {
  id: number
  name: string
  parent: number | null
  image: string | null
}

export type ProductImage = {
  id: number
  image: string
  product: number
}

export type CharacteristicField = {
  id: number
  name: string
}

export type ProductCharacteristic = {
  id: number
  field: CharacteristicField
  value_text: string
  value: number
  product: number
}

export type ProductVariant = {
  id: number
  name?: string
  value?: string
  title?: string
}

export type ProductVariantGroup = {
  id?: number
  type: string
  variants: ProductVariant[]
}

export type ProductSku = {
  id: number
  price: string | number | null
  stock_count: number
  variant_ids: number[]
}

export type ProductItem = {
  id: number
  name: string
  description: string
  category: ProductCategory
  brand: ProductBrand
  stock_count: number
  price: string
  main_image: string
  images: ProductImage[]
  characteristics: ProductCharacteristic[]
  variant_groups?: ProductVariantGroup[]
  skus?: ProductSku[]
}

export type ProductState = {
  loading: boolean
  loadingMore: boolean
  products: ProductItem[]
  count: number
  page: number
  hasMore: boolean
  detailLoading: boolean
  selectedProduct: ProductItem | null
  searchLoading: boolean
  searchResults: ProductItem[]
}
