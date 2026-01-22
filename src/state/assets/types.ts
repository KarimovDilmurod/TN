import { Asset } from 'types/data'

export type AssetsState = {
  getAssetLoading?: boolean
  assetsData: Asset[]
  selectedAssetItem: Asset | null
}
