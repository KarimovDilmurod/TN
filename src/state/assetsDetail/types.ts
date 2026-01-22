import { IChart } from 'types/data'

export type AssetDetailState = {
  chartList: {
    [pair: string]: {
      [interval: number]: IChart[]
    }
  }
  getChartLoading?: boolean
}
