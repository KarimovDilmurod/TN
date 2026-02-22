export type BannerItem = {
  id: number
  image: string
  link: string
}

export type BannersState = {
  loading: boolean
  banners: BannerItem[]
}
