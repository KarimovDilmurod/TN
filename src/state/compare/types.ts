export type TProduct = {
  id: number
  title: string
  price: string
  oldPrice?: string
  discount?: string
  onSale: boolean
  image: string
  images?: string[]
  characteristics: {
    battery: number    // mAh
    camera: number    // MP
    ram: number       // GB
    storage: number   // GB
    screen: number    // inches
    weight: number    // grams
  }
}

export type TCompareState = {
  selectedProducts: TProduct[]
}
