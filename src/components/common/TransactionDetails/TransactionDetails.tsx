import { useStyles } from 'hooks/useStyles'
import React from 'react'

import Columns from '../Columns'
import CustomText from '../CustomText'
import { Space } from '../Space'
import stylesConfig from './TransactionDetails.styles'
interface IProps {
  title: string
  totalETH: string
  currencyAmount?: string
}

export const TransactionDetails = (props: IProps) => {
  const { title, totalETH, currencyAmount } = props
  useStyles(stylesConfig)

  return (
    <Columns justify="space-between">
      <CustomText color="graySecondaryText" children={title} size={12} />

      <Columns>
        <CustomText
          color="graySecondaryText"
          children={currencyAmount}
          size={12}
        />

        <Space width={5} />

        <CustomText children={totalETH} size={12} />
      </Columns>
    </Columns>
  )
}
