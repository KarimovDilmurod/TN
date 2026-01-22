import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import { isArray } from 'lodash'
import { IChart } from 'types/data'

export const getAssetDetailChartAction = createAsyncThunk<
  IChart[],
  { params: { interval: number; pair: string; since?: string | number } }
>('assetDetail/getChart', async arg => {
  try {
    const { data: response } = await axios.get<{
      result: { A: (string | number)[][] }
    }>('https://api.kraken.com/0/public/OHLC', {
      params: arg.params,
    })

    if (response.result) {
      const list =
        Object.entries(response.result)
          .filter(([, value]) => isArray(value))[0][1]
          .map<IChart>(i => ({
            value: parseFloat(i[4] as string) as number,
            dataPointText: i[4]?.toString(),
          })) || []

      return list
    }

    throw 'Error'
  } catch (e: any) {
    throw e
  }
})
